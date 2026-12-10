import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { Router, RouterLink } from '@angular/router';
import { AppointmentService } from '../../services/appointment.service';
import { NotificationService } from '../../services/notification.service';

@Component({
  selector: 'app-appointment',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './appointment.html',
  styleUrls: ['./appointment.css']
})
export class AppointmentComponent implements OnInit {
  doctors: any[] = [];
  
  selectedDoctorId: string = '';
  selectedDate: string = '';
  selectedTime: string = '';
  additionalNotes: string = '';

  timeSlots = [
    { start: '09:00 AM', end: '09:30 AM' }, { start: '09:30 AM', end: '10:00 AM' },
    { start: '10:00 AM', end: '10:30 AM' }, { start: '10:30 AM', end: '11:00 AM' },
    { start: '11:00 AM', end: '11:30 AM' }, { start: '11:30 AM', end: '12:00 PM' },
    { start: '01:00 PM', end: '01:30 PM' }, { start: '01:30 PM', end: '02:00 PM' },
    { start: '02:00 PM', end: '02:30 PM' }, { start: '02:30 PM', end: '03:00 PM' }
  ];

  constructor(
    private http: HttpClient, 
    private router: Router,
    private appointmentService: AppointmentService, // Injected the service
    private notificationService: NotificationService
  ) {}

  ngOnInit() {
    this.http.get<any[]>('/api/Doctors').subscribe({
      next: (data) => this.doctors = data,
      error: (err) => console.error('Failed to load doctors', err)
    });
  }

  selectTimeSlot(time: string) {
    this.selectedTime = time;
  }

  confirmBooking() {
    if (!this.selectedDoctorId || !this.selectedDate || !this.selectedTime) {
      this.notificationService.warning('Please select a doctor, date, and time slot.');
      return;
    }

    const currentPatientId = sessionStorage.getItem('patientId');
    if (!currentPatientId) {
      this.notificationService.warning('Please log in to book.');
      this.router.navigate(['/']);
      return;
    }

    const bookingData = {
      doctorId: Number(this.selectedDoctorId),
      patientId: Number(currentPatientId), 
      date: this.selectedDate,      
      time: this.selectedTime,      
      notes: this.additionalNotes,
      status: 'Pending' 
    };

    // Use the Service instead of http.post!
    this.appointmentService.bookAppointment(bookingData).subscribe({
      next: () => {
        this.notificationService.success(`Appointment booked for ${this.selectedDate}! Waiting for Admin approval.`);
        this.router.navigate(['/patient-dashboard']); 
      },
      error: (err) => this.notificationService.error('Failed to book appointment.')
    });
  }
}