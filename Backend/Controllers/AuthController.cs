using FitnessApp.Data;
using FitnessApp.DTOs;
using FitnessApp.Models;
using FitnessApp.Services;
using Microsoft.AspNetCore.Identity.Data;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace FitnessApp.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class AuthController : ControllerBase
    {
        private readonly IConfiguration _configuration;
        private readonly AppDbContext _context;
        private readonly TokenService _tokenService;

        public AuthController(AppDbContext context, IConfiguration configuration, TokenService tokenService)
        {
            _context = context;
            _configuration = configuration;
            _tokenService = tokenService;
        }

        [HttpPost("register")]
        public async Task<IActionResult> Register(RegisterDTO dto)
        {
            var user = new User
            {
                Name = dto.Name,
                Email = dto.Email,
                PasswordHash = dto.Password
            };

            _context.Users.Add(user);
            await _context.SaveChangesAsync();

            return Ok("User Registered");
        }
        /*
          [HttpPost("login")]
          public IActionResult Login(LoginDTO dto)
          {
              var user = _context.Users.FirstOrDefault(x => x.Email == dto.Email && x.PasswordHash == dto.Password);

              if (user == null)
                  return Unauthorized("Invalid credentials");

              var tokenHandler = new JwtSecurityTokenHandler();
              var key = Encoding.ASCII.GetBytes(_configuration["Jwt:Key"]);

              var tokenDescriptor = new SecurityTokenDescriptor
              {
                  Subject = new System.Security.Claims.ClaimsIdentity(new[]
                  {
              new System.Security.Claims.Claim("Id", user.Id.ToString()),
              new System.Security.Claims.Claim("Email", user.Email)
          }),
                  Expires = DateTime.UtcNow.AddMinutes(60),
                  Issuer = _configuration["Jwt:Issuer"],
                  Audience = _configuration["Jwt:Audience"],
                  SigningCredentials = new SigningCredentials(
                      new SymmetricSecurityKey(key),
                      SecurityAlgorithms.HmacSha256Signature)
              };

              var token = tokenHandler.CreateToken(tokenDescriptor);

              return Ok(new
              {
                  token = tokenHandler.WriteToken(token)
              });
          }
      }
   */

        [HttpPost("login")]
        public IActionResult Login(LoginRequest request)
        {
             var user = _context.Users.SingleOrDefault(u => u.Email == request.Email);

            if (user == null)
                return Unauthorized();

            var accessToken = _tokenService.GenerateAccessToken(user);
            var refreshToken = _tokenService.GenerateRefreshToken();

            user.RefreshToken = refreshToken;
            user.RefreshTokenExpiry = DateTime.UtcNow.AddDays(7);

            _context.SaveChanges();

            Response.Cookies.Append("refreshToken", refreshToken, new CookieOptions
            {
                HttpOnly = true,
                Secure = true, // set false in localhost if needed
                SameSite = SameSiteMode.Strict,
                Expires = DateTime.UtcNow.AddDays(7)
            });

            return Ok(new { accessToken });
        }

    }
}
