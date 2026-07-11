import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Adminconnecte {
  private apiUrl = 'http://192.168.1.114:8000/api'

  constructor(private http: HttpClient) {}

  getAdmin(): Observable<any>{
      const token = localStorage.getItem('admin-auth');
      const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`,
      'content-Type': `application/json`
    });

    return this.http.get(`${this.apiUrl}/info_admin`, {headers});
  }
}
