import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router'; 
import { AuthService } from '../../services/auth'; 
import { NotificationService } from '../../services/notification.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, FormsModule], 
  templateUrl: './home.html',
  styleUrls: ['./home.css']
})
export class HomeComponent {
  showLoginForm = false;
  selectedRole = ''; 
  
  loginData = { username: '', password: '' }; 

  constructor(
    private router: Router,
    private authService: AuthService,
    private notificationService: NotificationService
  ) {} 

  openLogin(role: string) {
    this.selectedRole = role; 
    this.showLoginForm = true;
    this.loginData = { username: '', password: '' }; 
  }

  closeModal() {
    this.showLoginForm = false;
  }

  goToRegister() {
    this.showLoginForm = false; 
    this.router.navigate(['/register']); 
  }

  onLogin(event: Event) {
    event.preventDefault();
    if (!this.loginData.username || !this.loginData.password) {
      this.notificationService.warning('Please enter both username and password');
      return;
    }

    this.authService.login(this.loginData).subscribe({
      next: (response: any) => {
        const userRole = response.role || response.Role || response.userRole || response.UserRole;

        // If the backend does not return a role, still allow patient login by default.
        const normalizedRole = userRole ? userRole.toString() : this.selectedRole;

        if (this.selectedRole === 'Patient' && (normalizedRole === 'Admin' || normalizedRole === 'Staff')) {
          this.notificationService.error('Access Denied: You are a Staff member. Please use the Staff Login portal.');
          return; 
        }

        if (this.selectedRole === 'Staff' && normalizedRole === 'Patient') {
          this.notificationService.error('Access Denied: You are a Patient. Please use the Patient Login portal.');
          return; 
        }

        this.notificationService.success(`Login Successful! Welcome ${normalizedRole}`);
        this.showLoginForm = false; 

        if (normalizedRole === 'Admin' || normalizedRole === 'Staff') {
          this.router.navigate(['/admin-dashboard']); 
        } else {
          const patientId = response?.patientId || response?.id || response?.userId || '1';
          const patientName = response?.firstName || response?.name || this.loginData.username || 'Patient';
          sessionStorage.setItem('patientId', patientId.toString());
          sessionStorage.setItem('patientName', patientName);
          this.router.navigate(['/patient-dashboard']); 
        }
      },
      error: (err) => {
        console.error("Login Failed:", err);
        this.notificationService.error('Invalid Username or Password. Please check your credentials.');
      }
    });
  }
}