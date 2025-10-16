import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { UnderwriterService } from '../../services/underwriter.service';
import { Underwriter } from '../../models/underwriter.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-register-underwriter',
  templateUrl: './register-underwriter.component.html',
  styleUrls: ['./register-underwriter.component.css'],
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule] 
})
export class RegisterUnderwriterComponent {
  registerForm: FormGroup;
  successMessage: string = '';
  errorMessage: string = '';
  isLoading: boolean = false;
  showPassword: boolean = false; // Add this property

  constructor(
    private fb: FormBuilder,
    private underwriterService: UnderwriterService,
    private router: Router
  ) {
    this.registerForm = this.fb.group({
      name: ['', Validators.required],
      dob: ['', Validators.required],
      joiningDate: ['', Validators.required],
      username: ['', Validators.required],
      password: ['', [Validators.required, Validators.minLength(6)]],
      role: ['UNDERWRITER']
    });
  }

  // Add this method to toggle password visibility
  togglePasswordVisibility(): void {
    this.showPassword = !this.showPassword;
  }

  onSubmit(): void {
    if (this.registerForm.valid) {
      this.isLoading = true;
      this.successMessage = '';
      this.errorMessage = '';

      const newUnderwriter: Underwriter = {
        name: this.registerForm.value.name,
        dob: this.registerForm.value.dob,
        joiningDate: this.registerForm.value.joiningDate,
        login: {
          username: this.registerForm.value.username,
          password: this.registerForm.value.password,
          role: this.registerForm.value.role
        }
      };

      this.underwriterService.register(newUnderwriter).subscribe({
        next: (response) => {
          this.isLoading = false;
          this.successMessage = 'Underwriter registered successfully! Redirecting to login...';
          console.log(response);

          setTimeout(() => {
            this.router.navigate(['/login']);
          }, 1500);
        },
        error: (err) => {
          this.isLoading = false;
          console.error(err);
          this.errorMessage = 'Failed to register underwriter. Please try again.';
        }
      });
    }
  }
}