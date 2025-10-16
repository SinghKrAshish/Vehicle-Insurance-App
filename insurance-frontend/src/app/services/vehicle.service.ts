import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Vehicle } from '../models/vehicle.model';

@Injectable({
  providedIn: 'root'
})
export class VehicleService {
  private apiUrl = 'http://localhost:8080/api'; // use proxy or base URL of Spring Boot

  constructor(private http: HttpClient) {}

  // Register new vehicle
  registerVehicle(vehicle: Vehicle): Observable<Vehicle> {
    return this.http.post<Vehicle>(`${this.apiUrl}/vehicles`, vehicle);
  }

  // Get all vehicles
  getAllVehicles(): Observable<Vehicle[]> {
    return this.http.get<Vehicle[]>(`${this.apiUrl}/vehicles`);
  }

  // Get vehicle by id
  getVehicleById(id: number): Observable<Vehicle> {
    return this.http.get<Vehicle>(`${this.apiUrl}/vehicles/${id}`);
  }

  // Update policy type
  updatePolicyType(id: number, type: string): Observable<Vehicle> {
    return this.http.put<Vehicle>(`${this.apiUrl}/vehicles/${id}/type?type=${type}`, {});
  }

  // Renew policy
  renewPolicy(id: number): Observable<Vehicle> {
    return this.http.post<Vehicle>(`${this.apiUrl}/vehicles/${id}/renew`, {});
  }

  
}
