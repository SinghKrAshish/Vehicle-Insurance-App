import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Underwriter } from '../models/underwriter.model';

@Injectable({
  providedIn: 'root'
})
export class UnderwriterService {
  private apiUrl = 'http://localhost:8080/api';

  constructor(private http: HttpClient) {}

  // US001 - Register UnderWriter
  register(underwriter: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/underwriters`, underwriter);
  }

  // US008 - Update UnderWriter
  update(id: number, underwriter: any): Observable<any> {
    return this.http.put(`${this.apiUrl}/${id}`, underwriter);
  }

  // US008 - Delete UnderWriter
  delete(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }

  // US009 - View all UnderWriters
  getAll(): Observable<any> {
    return this.http.get(this.apiUrl);
  }

  // US009 - View UnderWriter by ID
  getById(id: number): Observable<any> {
    return this.http.get(`${this.apiUrl}/underwriters/${id}`);
  }

  getAllUnderwriters(): Observable<Underwriter[]> {
  return this.http.get<Underwriter[]>(`${this.apiUrl}/underwriters`);
}

// updateUnderwriter(id: number, data: any): Observable<Underwriter> {
//   return this.http.put<Underwriter>(`${this.apiUrl}/underwriters/${id}`, data);
// }

deleteUnderwriter(id: number): Observable<void> {
  return this.http.delete<void>(`${this.apiUrl}/underwriters/${id}`);
}

updateUnderwriter(id: number, underwriter: Underwriter): Observable<Underwriter> {
  return this.http.put<Underwriter>(`${this.apiUrl}/underwriters/${id}`, underwriter);
}


}

