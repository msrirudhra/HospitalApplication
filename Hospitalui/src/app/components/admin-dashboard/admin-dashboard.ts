import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, Router } from '@angular/router'; // Added Router for logout
import { AppointmentService } from '../../services/appointment.service'; 
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './admin-dashboard.html',
  styleUrls: ['./admin-dashboard.css']
})
export class AdminDashboardComponent implements OnInit, OnDestroy {
  // Updated to include 'pendingAppointments' for your alert box
  stats = {
    totalPatients: 1240,
    totalDoctors: 48,
    pendingAppointments: 0, 
    revenue: 12450
  };

  // Added array to hold the recent preview data
  recentAppointments: any[] = [];
  isLoading = true;
  private subscription: Subscription | null = null;

  constructor(
    private appointmentService: AppointmentService,
    private router: Router // Injected router so the logout button works
  ) {}

 ngOnInit() {
  console.log('AdminDashboard component initializing...');
  this.isLoading = true;
  this.subscription = this.appointmentService.getAllAppointments().subscribe({
    next: (data: any[]) => {
      console.log('✅ Raw appointments data received:', data);
      
      if (!data || data.length === 0) {
        console.warn('⚠️ No appointments received from API');
        this.recentAppointments = [];
        this.isLoading = false;
        return;
      }

      // Log the structure of the first appointment to see property names
      console.log('First appointment object:', JSON.stringify(data[0], null, 2));

      // Calculate pending appointments (case-insensitive)
      const pendingCount = data.filter((appt: any) => 
        (appt.status || '')?.toLowerCase() === 'pending'
      ).length;
      this.stats.pendingAppointments = pendingCount;
      console.log(`✅ Pending appointments: ${pendingCount}`);

      // Sort by appointmentId descending (newest first)
      this.recentAppointments = data
        .sort((a, b) => b.appointmentId - a.appointmentId)
        .slice(0, 5);
      
      console.log('✅ Top 5 recent appointments:', this.recentAppointments);
      console.log('First recent appointment:', JSON.stringify(this.recentAppointments[0], null, 2));
      this.isLoading = false;
    },
    error: (err) => {
      console.error('❌ Failed to load appointments:', err);
      console.error('Error status:', err.status);
      console.error('Error message:', err.message);
      console.error('Error details:', JSON.stringify(err, null, 2));
      this.recentAppointments = [];
      this.isLoading = false;
    }
  });
}

  ngOnDestroy() {
    // Unsubscribe when component is destroyed
    if (this.subscription) {
      this.subscription.unsubscribe();
    }
  }

  logout() {
    sessionStorage.clear();
    this.router.navigate(['/']);
  }
}