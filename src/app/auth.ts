import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Auth {
  private apiUrl = 'http://192.168.1.114:8000/api';

  constructor(private http: HttpClient) {}

  login(creditentials: {email: string; password: string}): Observable<any> {
    return this.http.post(`${this.apiUrl}/loginAdmin`, creditentials);
  }

  register(userData: {name: string, email: string, role: string, password: string}): Observable<any> {
    return this.http.post(`${this.apiUrl}/registerAdmin`, userData);
  }

  saveToken(token: string): void {
    localStorage.setItem('admin-auth', token);
  }

  getToken(): string | null {
    return localStorage.getItem(`admin-auth`);
  }

  logout(): void {
    localStorage.removeItem(`admin-auth`);
  }

  isLoggedIn(): boolean {
    return !!this.getToken();
  }
}
