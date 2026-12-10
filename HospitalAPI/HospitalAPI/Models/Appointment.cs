using System.ComponentModel.DataAnnotations;

namespace HospitalAPI.Models
{
    public class Appointment
    {
        [Key]
        public int AppointmentId { get; set; }

        public int DoctorId { get; set; }

        public int PatientId { get; set; }

        public string AppointmentDate { get; set; } = string.Empty;

        public string AppointmentTime { get; set; } = string.Empty;

        public string Notes { get; set; } = string.Empty;

        public string Status { get; set; } = "Confirmed";
    }
}