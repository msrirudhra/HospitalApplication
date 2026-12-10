using HospitalAPI.Data;
using HospitalAPI.Models;
using Microsoft.AspNetCore.Builder;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Hosting;
using Prometheus;

var builder = WebApplication.CreateBuilder(args);

// ==========================================
// 1. SERVICES CONFIGURATION
// ==========================================

// Add Controllers
builder.Services.AddControllers();

// Database Connection
builder.Services.AddDbContext<HospitalDbContext>(options =>
    options.UseSqlServer(
        builder.Configuration.GetConnectionString("DefaultConnection"),
        sql => sql.EnableRetryOnFailure()
    ));

// Swagger OpenAPI Setup
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

// CORS Configuration for Angular frontend
builder.Services.AddCors(options => {
    options.AddPolicy("HospitalAppPolicy", policy =>
    {
        policy.WithOrigins("http://localhost", "http://localhost:4000", "http://localhost:4200")
              .AllowAnyHeader()
              .AllowAnyMethod();
    });
});

var app = builder.Build();

// Ensure database & tables exist in fresh environments (e.g. new Docker SQL container)
using (var scope = app.Services.CreateScope())
{
    var db = scope.ServiceProvider.GetRequiredService<HospitalDbContext>();
    db.Database.EnsureCreated();

    if (!db.Users.Any())
    {
        db.Users.AddRange(
            new User { Username = "admin", PasswordHash = "admin123", Role = "Admin", CreatedAt = DateTime.Now },
            new User { Username = "staff01", PasswordHash = "staff123", Role = "Staff", CreatedAt = DateTime.Now }
        );
        db.SaveChanges();
    }
}

// ==========================================
// 2. MIDDLEWARE PIPELINE
// ==========================================

// Capture incoming HTTP request metrics (speeds, count, status codes)
app.UseHttpMetrics();

// Swagger UI Configuration
app.UseSwagger();
app.UseSwaggerUI();

// Apply CORS Policy
app.UseCors("HospitalAppPolicy");

// Enable Authorization middleware
app.UseAuthorization();

// ==========================================
// 3. ENDPOINT ROUTING
// ==========================================

// Map API Controller endpoints
app.MapControllers();

// Map Prometheus Metrics endpoint (Creates the /metrics URL page)
app.MapMetrics();

// Run the application
app.Run();