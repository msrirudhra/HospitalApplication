import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class DepartmentService {
  // Make sure this port matches your C# backend (Swagger) URL!
  private apiUrl = '/api/Departments'; 

  constructor(private http: HttpClient) {}

  getAllDepartments(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }

  addDepartment(data: any): Observable<any> {
    return this.http.post(this.apiUrl, data);
  }

  updateDepartment(id: number, data: any): Observable<any> {
    return this.http.put(`${this.apiUrl}/${id}`, data);
  }

  deleteDepartment(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}