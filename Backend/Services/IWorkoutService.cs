using FitnessApp.Models;

namespace FitnessApp.Services
{
    public interface IWorkoutService
    {
        Task<List<Workout>> GetWorkouts();
        Task AddWorkout(Workout workout);
    }
}
