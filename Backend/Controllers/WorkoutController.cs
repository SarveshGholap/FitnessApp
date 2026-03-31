using Microsoft.AspNetCore.Mvc;
using FitnessApp.Models;
using FitnessApp.Services;
using Microsoft.AspNetCore.Authorization;
using System.Security.Claims;
using FitnessApp.DTOs;
namespace FitnessApp.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class WorkoutController : ControllerBase
    {
        //private static List<Workout> workouts = new List<Workout>
        //{
        //    new Workout{Id=1, Name="Running", Duration=30, CaloriesBurned=250, Date=DateTime.Now},
        //    new Workout{Id=2, Name="Cycling", Duration=45, CaloriesBurned=400, Date=DateTime.Now}
        //};
        private readonly IWorkoutService _service;
        public WorkoutController(IWorkoutService service)
        {
            _service = service;
        }
        [Authorize]
        [HttpGet]
        public async Task<IActionResult> GetWorkouts()      
        {
            var workouts = await _service.GetWorkouts();
            return Ok(workouts);
        }

        [Authorize]
        [HttpPost]
        public async Task<IActionResult> AddWorkout(WorkoutDTO dto)
        {
            var idClaim = User.FindFirst("Id")?.Value;
            if (string.IsNullOrWhiteSpace(idClaim) || !int.TryParse(idClaim, out var userId))
                return Unauthorized("Missing or invalid user Id claim.");

            var workout = new Workout
            {
                Name = dto.Name,
                Duration = dto.Duration,
                CaloriesBurned = dto.CaloriesBurned,
                Date = dto.Date,
                UserId = userId
            };
           await _service.AddWorkout(workout);
           return Ok(workout);
        }
    }
}
