import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  // Make sure this port matches your running backend!
  private apiUrl = '/api/Auth'; 

  constructor(private http: HttpClient) {}

  login(credentials: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/login`, credentials);
  }

  // ADD THIS IF YOU DON'T HAVE IT YET:
  register(userData: any): Observable<any> {
    // This sends the data to your .NET POST /api/Auth/register endpoint
    return this.http.post(`${this.apiUrl}/register`, userData); 
  }
}