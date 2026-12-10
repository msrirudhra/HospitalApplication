import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AppointmentService } from '../../services/appointment.service';
import { NotificationService } from '../../services/notification.service';

@Component({
  selector: 'app-admin-appointments',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './admin-appointments.html',
  styleUrls: ['./admin-appointments.css']
})
export class AdminAppointmentsComponent implements OnInit {
  // FIXED: Variable name now matches the HTML template exactly
  appointments: any[] = [];

  constructor(
    private appointmentService: AppointmentService,
    private notificationService: NotificationService
  ) {}

  ngOnInit() {
    this.loadAppointments();
  }

  loadAppointments() {
    this.appointmentService.getAllAppointments().subscribe({
      next: (data: any) => {
        this.appointments = data;
      },
      error: (err: any) => console.error('Error fetching appointments', err)
    });
  }

  updateStatus(id: number, newStatus: string) {
    this.appointmentService.updateStatus(id, newStatus).subscribe({
      next: () => {
        this.notificationService.success(`Appointment marked as ${newStatus}`);
        this.loadAppointments(); // Refresh the table
      },
      error: (err: any) => this.notificationService.error('Failed to update status')
    });
  }
}