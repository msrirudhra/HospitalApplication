using System.ComponentModel.DataAnnotations;

namespace HospitalAPI.Models
{
    public class Doctor
    {
        [Key]
        public int DoctorId { get; set; }

        public string FirstName { get; set; } = string.Empty;

        public string LastName { get; set; } = string.Empty;

        public string Specialization { get; set; } = string.Empty;

        public string Department { get; set; } = string.Empty;

        // --- NEW FIELDS TO MATCH ANGULAR ---
        public int Experience { get; set; }
        public string AvailableTiming { get; set; } = string.Empty;

        public bool IsAvailable { get; set; }
    }
}