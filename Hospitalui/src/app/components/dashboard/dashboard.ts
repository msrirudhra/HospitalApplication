import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Router, RouterLink } from '@angular/router';
import { forkJoin } from 'rxjs';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  // Ensure CommonModule is here to handle *ngIf/ngFor on refresh
  imports: [CommonModule, RouterLink], 
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css']
})
export class DashboardComponent implements OnInit {
  upcomingAppointments: any[] = [];
  doctors: any[] = [];
  patientName: string = '';
  isLoading = true;
  loadError = false;

  constructor(private http: HttpClient, private router: Router) {}

  ngOnInit() {
    const savedId = sessionStorage.getItem('patientId') || '1';
    this.patientName = sessionStorage.getItem('patientName') || 'Patient';

    if (!sessionStorage.getItem('patientId')) {
      console.warn('No patientId found in sessionStorage, using fallback id 1.');
    }

    this.loadPersonalDashboard(savedId);
  }

  loadPersonalDashboard(id: string) {
    forkJoin({
      doctors: this.http.get<any[]>('/api/Doctors'),
      // Matches your C# backend: [HttpGet("patient/{patientId}")]
      appointments: this.http.get<any[]>(`/api/Appointments/patient/${id}`)
    }).subscribe({
      next: (res) => {
        this.doctors = [...res.doctors];
        this.upcomingAppointments = [...res.appointments];
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Error loading personalized dashboard', err);
        this.loadError = true;
        this.isLoading = false;
      }
    });
  }

  getDoctorName(appt: any): string {
    const targetId = appt.doctorId || appt.DoctorId;
    const doc = this.doctors.find(d => (d.doctorId || d.id || d.doctorID) === targetId);
    return doc ? `Dr. ${doc.firstName} ${doc.lastName}` : 'Specialist';
  }

  logout() {
    sessionStorage.clear(); 
    this.router.navigate(['/']);
  }
}