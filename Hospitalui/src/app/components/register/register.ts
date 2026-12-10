import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth'; // 1. UNCOMMENTED
import { NotificationService } from '../../services/notification.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './register.html',
  styleUrls: ['./register.css']
})


// ... existing imports
export class RegisterComponent {
  registerData = {
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    gender: '',
    phoneNumber: ''
  };

  constructor(
    private router: Router,
    private authService: AuthService,
    private notificationService: NotificationService
  ) {} 

  onRegister(event: Event) {
    event.preventDefault();
    if (!this.registerData.firstName || !this.registerData.email || !this.registerData.password) {
      this.notificationService.warning('Please fill in all required fields.');
      return;
    }

    this.authService.register(this.registerData).subscribe({
      next: (res: any) => {
        const patientId = res?.patientId || res?.id || res?.userId || '1';
        const patientName = res?.firstName || res?.name || this.registerData.firstName;

        sessionStorage.setItem('patientId', patientId.toString());
        sessionStorage.setItem('patientName', patientName);

        this.notificationService.success('Account created successfully!');
        this.router.navigate(['/patient-dashboard']); 
      },
      error: (err) => {
        console.error("Registration Error:", err);
        const message = err?.error?.message || err?.message || 'Failed to create account.';
        this.notificationService.error(message);
      }
    });
  }
}