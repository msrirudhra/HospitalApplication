import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PatientService {
  // IMPORTANT: Change 7001 to whatever port your Swagger is running on!
 
  // Make sure this port matches what your .NET Swagger page says RIGHT NOW!
private apiUrl = '/api/Patients';

  constructor(private http: HttpClient) {}

  // Maps to GET /api/Patients
  getAllPatients(): Observable<any> {
    return this.http.get(this.apiUrl);
  }

  // Maps to GET /api/Patients/{id}
  getPatientById(id: number): Observable<any> {
    return this.http.get(`${this.apiUrl}/${id}`);
  }

  // Maps to POST /api/Patients
  addPatient(patientData: any): Observable<any> {
    return this.http.post(this.apiUrl, patientData);
  }

  // Maps to PUT /api/Patients/{id}
  updatePatient(id: number, patientData: any): Observable<any> {
    return this.http.put(`${this.apiUrl}/${id}`, patientData);
  }

  // Maps to DELETE /api/Patients/{id}
  deletePatient(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}