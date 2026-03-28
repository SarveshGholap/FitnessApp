using FitnessApp.Models;

namespace FitnessApp.Repositories
{
    public interface IWorkoutRepository
    {
        Task<List<Workout>> GetAllAsync();
        Task AddAsync(Workout workout);
    }
}
