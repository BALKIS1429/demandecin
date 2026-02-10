import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  // L'URL de backend PHP
  private apiUrl = 'http://localhost/cni_backend/api';

  constructor(private http: HttpClient) {}

 
  login(studentId: string, password: string): Observable<any> {
    return this.http.post(`${this.apiUrl}/login.php`, {
      studentId: studentId,
      password: password,
      captcha: 'test'
    });
  }


  submitRequest(requestData: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/submit_request.php`, requestData);
  }
}