import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class DashboardService {
  private apiUrl = 'http://192.168.1.114:8000/api';

  constructor(private http: HttpClient) {}

  getStats(): Observable<any> {
    const token = localStorage.getItem('admin-auth');

    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`,
      'content-Type': `application/json`
    });

    return this.http.get(`${this.apiUrl}/Stats`, {headers});
  }

  makeTransaction(data: any): Observable<any> {
  const token = localStorage.getItem('admin-auth');

  const headers = new HttpHeaders({
    Authorization: `Bearer ${token}`,
    'Content-Type': 'application/json'
  });

  return this.http.post(
    `${this.apiUrl}/makeTransaction`,
    data,
    { headers }
  );
}
getTransactions(): Observable<any> {
  const token = localStorage.getItem('admin-auth');

  const headers = new HttpHeaders({
    Authorization: `Bearer ${token}`,
    'Content-Type': 'application/json'
  });

  return this.http.get(
    `${this.apiUrl}/ListeTransaction`,
    { headers }
  );
}

getUsers(): Observable<any> {
    const token = localStorage.getItem('admin-auth');
    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json'
    });
    return this.http.get(`${this.apiUrl}/ListeUtulisateur`, { headers });
  }

  getTransactionsByUser(hashid: string): Observable<any> {
    const token = localStorage.getItem('admin-auth');
    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json'
    });
    return this.http.get(`${this.apiUrl}/HistoByUser/${hashid}`, { headers });
  }
}
