using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using HospitalAPI.Data;
using HospitalAPI.Models;
using System;
using System.Threading.Tasks;

namespace HospitalAPI.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class AuthController : ControllerBase
    {
        private readonly HospitalDbContext _context;

        public AuthController(HospitalDbContext context)
        {
            _context = context;
        }

        
        [HttpPost("login")]
        public async Task<IActionResult> Login([FromBody] LoginDto loginDto)
        {
          
            var user = await _context.Users
                .FirstOrDefaultAsync(u => u.Username == loginDto.Username);

           
            if (user == null || user.PasswordHash != loginDto.Password)
            {
                return Unauthorized("Invalid Username or Password");
            }


            return Ok(new
            {
                username = user.Username,
                role = user.Role,
                message = "Login Successful!"
            });
        }

        
        [HttpPost("register")]
        public async Task<IActionResult> Register([FromBody] RegisterDto dto)
        {
          
            var userExists = await _context.Users.AnyAsync(u => u.Username == dto.Email);
            if (userExists)
            {
                return BadRequest("A user with this email already exists.");
            }

          
            var user = new User
            {
                Username = dto.Email,     
                PasswordHash = dto.Password, 
                Role = "Patient",           
                CreatedAt = DateTime.Now
            };
            _context.Users.Add(user);

            var patient = new Patient
            {
                FirstName = dto.FirstName,
                LastName = dto.LastName,
                Email = dto.Email,
                Gender = dto.Gender,
                PhoneNumber = dto.PhoneNumber,
                DateOfBirth = DateTime.Now, 
                CreatedAt = DateTime.Now
            };
            _context.Patients.Add(patient);

           
            await _context.SaveChangesAsync();

            return Ok(new { message = "Registration successful! You can now log in." });
        }
    }
}