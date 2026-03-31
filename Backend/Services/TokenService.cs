using System;
using System.Text;
using System.Security.Claims;
using System.IdentityModel.Tokens.Jwt; // For JwtSecurityToken
using Microsoft.IdentityModel.Tokens;   // For SecurityKey/SigningCredentials
using System.Security.Cryptography;    // For RandomNumberGenerator
using Microsoft.AspNetCore.Mvc;        // For ControllerBase/HttpPost
using FitnessApp.Models;

namespace FitnessApp.Services
{
	public class TokenService
	{
		private readonly IConfiguration _config;

		public TokenService(IConfiguration config)
		{
			_config = config;
		}

		public string GenerateAccessToken(User user)
		{
			var claims = new[]
			{
				new Claim("Id", user.Id.ToString()),
				new Claim(ClaimTypes.Name, user.Name),
				new Claim(ClaimTypes.Email, user.Email),
			};

			var key = new SymmetricSecurityKey(
				Encoding.UTF8.GetBytes(_config["Jwt:Key"])
			);

			var creds = new SigningCredentials(key, SecurityAlgorithms.HmacSha256);

			var token = new JwtSecurityToken(
				issuer: _config["Jwt:Issuer"],
				audience: _config["Jwt:Audience"],
				expires: DateTime.UtcNow.AddMinutes(15),
				claims: claims,
				signingCredentials: creds
			);

			return new JwtSecurityTokenHandler().WriteToken(token);
		}

		public string GenerateRefreshToken()
		{
			return Convert.ToBase64String(RandomNumberGenerator.GetBytes(64));
		}
	}
}