import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AppointmentService {

  // 1. Double-check this port matches your backend exactly!
  private apiUrl = '/api/Appointments';

  constructor(private http: HttpClient) {}

  // Used by Admin to see everything
  getAllAppointments(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }

  // Used by Patient Dashboard to see only their records
  getAppointmentsByPatient(patientId: number): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/patient/${patientId}`);
  }

  // Used by Patient to book a new slot
  bookAppointment(data: any): Observable<any> {
    return this.http.post(this.apiUrl, data);
  }

  // Used by Admin to Approve/Cancel
  updateStatus(id: number, status: string): Observable<any> {
    // We send an object to match the DTO in your .NET Controller
    return this.http.put(`${this.apiUrl}/${id}/status`, { status });
  }
}