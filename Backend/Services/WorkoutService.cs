using FitnessApp.Models;
using FitnessApp.Repositories;

namespace FitnessApp.Services
{
    public class WorkoutService : IWorkoutService
    {
        private IWorkoutRepository _repository;

        public WorkoutService(IWorkoutRepository repository)
        {
            _repository = repository;
        }
        public async Task<List<Workout>> GetWorkouts()
        {
            return await _repository.GetAllAsync();
        }
        public async Task AddWorkout(Workout workout)
        {
            await _repository.AddAsync(workout);
        }
    }
}
