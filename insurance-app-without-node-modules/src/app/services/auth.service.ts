import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = 'http://localhost:8080/api';
  private isLoggedInSubject = new BehaviorSubject<boolean>(this.checkInitialAuthState());
  public isLoggedIn$: Observable<boolean> = this.isLoggedInSubject.asObservable();

  constructor(
    private http: HttpClient,
    private router: Router
  ) {}

  private checkInitialAuthState(): boolean {
    return !!localStorage.getItem('user');
  }

  login(credentials: { username: string; password: string }): Observable<any> {
    return this.http.post(`${this.apiUrl}/login`, credentials);
  }

  // Method to handle successful login
  handleSuccessfulLogin(response: any): void {
    localStorage.setItem('user', JSON.stringify(response));
    this.isLoggedInSubject.next(true);
  }

  // Method to handle logout
  logout(): void {
    localStorage.removeItem('user');
    this.isLoggedInSubject.next(false);
    this.router.navigate(['/home']);
  }

  // Get current user data
  getCurrentUser(): any {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  }

  // Force update auth state (useful for external changes)
  updateAuthState(): void {
    this.isLoggedInSubject.next(this.checkInitialAuthState());
  }
}