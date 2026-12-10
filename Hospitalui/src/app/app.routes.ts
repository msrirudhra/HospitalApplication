import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home';
import { LoginComponent } from './components/login/login';
import { RegisterComponent } from './components/register/register';
import { DashboardComponent } from './components/dashboard/dashboard';
import { AppointmentComponent } from './components/appointment/appointment';
import { AdminDashboardComponent } from './components/admin-dashboard/admin-dashboard';
import { AdminAppointmentsComponent } from './components/admin-appointments/admin-appointments';
import { AdminDoctorsComponent } from './components/admin-doctors/admin-doctors';
import { PatientsComponent } from './components/patients/patients';
import { AdminDepartmentsComponent } from './components/admin-departments/admin-departments';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'login/:role', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'patient-dashboard', component: DashboardComponent },
  { path: 'book-appointment', component: AppointmentComponent },
  { path: 'admin-dashboard', component: AdminDashboardComponent },
  { path: 'admin-doctors', component: AdminDoctorsComponent },
  { path: 'admin-patients', component: PatientsComponent },
  { path: 'admin-appointments', component: AdminAppointmentsComponent },
  { path: 'admin-departments', component: AdminDepartmentsComponent },
  { path: '**', redirectTo: '' }

];