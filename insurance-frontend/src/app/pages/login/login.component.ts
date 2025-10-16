import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { Login } from '../../models/login.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'],
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule] 
})
export class LoginComponent {
  isLoading = false;
  showPassword = false;
  loginForm: FormGroup;
  errorMessage: string = '';

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    this.loginForm = this.fb.group({
      username: ['', Validators.required],
      password: ['', Validators.required]
    });
  }

  togglePasswordVisibility(): void {
    this.showPassword = !this.showPassword;
  }

  onSubmit(): void {
    if (this.loginForm.valid) {
      this.isLoading = true;
      this.errorMessage = '';

      const credentials: Login = {
        username: this.loginForm.value.username,
        password: this.loginForm.value.password
      };

      this.authService.login(credentials).subscribe({
        next: (response) => {
          this.isLoading = false;
          console.log('Login response:', response);

          if (response.status) {
            // Use AuthService to handle successful login
            this.authService.handleSuccessfulLogin(response);

            // ✅ Redirect based on role
            if (response.role === 'ADMIN') {
              this.router.navigate(['/admin/manage-underwriters']);
            } else if (response.role === 'UNDERWRITER') {
              this.router.navigate(['/dashboard']);
            } else {
              // Default redirect if role is not specified
              this.router.navigate(['/dashboard']);
            }
          } else {
            this.errorMessage = 'Invalid username or password';
          }
        },
        error: (err) => {
          this.isLoading = false;
          console.error(err);
          this.errorMessage = 'Something went wrong. Please try again.';
        }
      });
    }
  }
}