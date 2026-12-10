import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { HttpClient } from '@angular/common/http'; // Added for API calls
import { NotificationService } from '../../services/notification.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class LoginComponent implements OnInit {
  selectedRole: string = '';
  loginData = { username: '', password: '' };

  constructor(
    private route: ActivatedRoute, 
    private router: Router,
    private http: HttpClient, // Inject HttpClient
    private notificationService: NotificationService
  ) {}

  ngOnInit() {
    this.selectedRole = this.route.snapshot.paramMap.get('role') || 'Patient';
  }

  onLogin() {
    if (this.selectedRole === 'Admin') {
      this.router.navigate(['/admin-dashboard']); 
      return;
    }

    this.http.post('/api/Auth/login', this.loginData).subscribe({
      next: (user: any) => {
        const userRole = user?.role || user?.Role || user?.userRole || user?.UserRole;
        const normalizedRole = userRole ? userRole.toString() : this.selectedRole;

        if (this.selectedRole === 'Patient' && (normalizedRole === 'Admin' || normalizedRole === 'Staff')) {
          this.notificationService.error('Access Denied: You are a Staff member. Please use the Staff Login portal.');
          return;
        }

        const patientId = user?.patientId || user?.id || user?.userId || '1';
        const patientName = user?.firstName || user?.name || this.loginData.username || 'Patient';

        sessionStorage.setItem('patientId', patientId.toString());
        sessionStorage.setItem('patientName', patientName);
        
        this.router.navigate(['/patient-dashboard']);
      },
      error: (err) => {
        console.error('Patient login failed', err);
        this.notificationService.error('Invalid username or password.');
      }
    });
  }
}