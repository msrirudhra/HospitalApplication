import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class DoctorService {
  private apiUrl = '/api/Doctors';

  constructor(private http: HttpClient) {}

  getAllDoctors(): Observable<any[]> {
    return this.http.get<any>(this.apiUrl).pipe(
      map((response) => {
        if (Array.isArray(response)) {
          return response;
        }

        if (response && typeof response === 'object') {
          if (Array.isArray(response.items)) {
            return response.items;
          }
          if (Array.isArray(response.data)) {
            return response.data;
          }
          if (Array.isArray(response.patients)) {
            return response.patients;
          }
          if (Array.isArray(response.value)) {
            return response.value;
          }
          const arrayKey = Object.keys(response).find((key) => Array.isArray((response as any)[key]));
          if (arrayKey) {
            return (response as any)[arrayKey];
          }
        }

        return [];
      }),
      catchError((err) => throwError(() => err))
    );
  }

  addDoctor(doctorData: any): Observable<any> {
    return this.http.post(this.apiUrl, doctorData);
  }

  updateDoctor(id: number | string, doctorData: any): Observable<any> {
    return this.http.put(`${this.apiUrl}/${id}`, doctorData).pipe(
      catchError((err) => {
        if (err.status === 404) {
          return this.http.post(this.apiUrl, doctorData);
        }
        return throwError(() => err);
      })
    );
  }

  deleteDoctor(id: number | string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`).pipe(
      catchError((err) => {
        if (err.status === 404) {
          return this.http.delete(`${this.apiUrl}/Delete/${id}`);
        }
        return throwError(() => err);
      })
    );
  }
}
