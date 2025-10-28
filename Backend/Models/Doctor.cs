using System.ComponentModel.DataAnnotations;

namespace Backend.Models
{
    public class Doctor
    {
        public int Id { get; set; }
        [Required(ErrorMessage = "First name is required")]
        public string FirstName { get; set; }
        [Required(ErrorMessage = "Last name is required")]
        public string LastName { get; set; }
        [Required(ErrorMessage = "Speciality is required")]
        public int SpecialityId { get; set; }
        public Speciality? Speciality { get; set; }
        [Required(ErrorMessage = "Clinic is required")]
        public int ClinicId { get; set; }
        public Clinic? Clinic { get; set; }
        public string? Image { get; set; }

        public ICollection<Appointment>? Appointments { get; set; }
    }
}