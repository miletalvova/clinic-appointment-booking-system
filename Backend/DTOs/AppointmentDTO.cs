using System.ComponentModel.DataAnnotations;
public class AppointmentDto
{
    public int Id { get; set; }
    public string Title { get; set; }
    public string PatientName { get; set; }
    public int PatientId { get; set; }
    public string ClinicName { get; set; }
    public int ClinicId { get; set; }
    public string CategoryName { get; set; }
    public int CategoryId { get; set; }
    public string DoctorName { get; set; }
    public int DoctorId { get; set; }
    public DateTime StartTime { get; set; }
    public int DurationMinutes { get; set; }
}