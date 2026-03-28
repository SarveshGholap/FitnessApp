using Microsoft.EntityFrameworkCore;
using FitnessApp.Models;
namespace FitnessApp.Data
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options)
        { 
        }

        public DbSet<Workout> Workouts { get; set; }
        public DbSet<User> Users { get; set; }
    }
}
