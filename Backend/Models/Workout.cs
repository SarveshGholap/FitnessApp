using Microsoft.AspNetCore.Mvc;

namespace FitnessApp.Models
{
    public class Workout 
    {
       public int Id { get; set; }
        public string Name { get; set; }
        public int Duration { get; set; }
        public int CaloriesBurned { get; set; }
        public DateTime Date {  get; set; }
        public int UserId { get; set; }
        //public User User { get; set; }

    }
}
