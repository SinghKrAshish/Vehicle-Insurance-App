import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { UnderwriterService } from '../../../services/underwriter.service';
import { Underwriter } from '../../../models/underwriter.model';

@Component({
  selector: 'app-update-admin',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './update-admin.component.html',
  styleUrls: ['./update-admin.component.css']
})
export class UpdateAdminComponent implements OnInit {
  adminForm!: FormGroup;
  adminId = 1; // assuming logged-in admin has ID = 1 (replace with Auth logic later)
  successMessage = '';
  errorMessage = '';

  constructor(private fb: FormBuilder, private underwriterService: UnderwriterService) {}

  ngOnInit(): void {
    this.adminForm = this.fb.group({
      name: ['', Validators.required],
      dob: ['', Validators.required],
      joiningDate: ['', Validators.required],
      username: ['', Validators.required],
      password: ['', [Validators.required, Validators.minLength(6)]],
      role: [{ value: 'ADMIN', disabled: true }]
    });

    this.loadAdminData();
  }

  loadAdminData() {
    this.underwriterService.getById(this.adminId).subscribe({
      next: (res) => {
        this.adminForm.patchValue({
          name: res.name,
          dob: res.dob,
          joiningDate: res.joiningDate,
          username: res.login.username,
          password: res.login.password,
          role: res.login.role
        });
        this.errorMessage = '';
      },
      error: () => {
        this.errorMessage = 'Error loading admin profile';
      }
    });
  }

  onSubmit() {
    if (this.adminForm.invalid) return;

    const updatedAdmin: Underwriter = {
      underwriterId: this.adminId,
      name: this.adminForm.value.name,
      dob: this.adminForm.value.dob,
      joiningDate: this.adminForm.value.joiningDate,
      login: {
        loginId: 1, // replace with real loginId from backend
        username: this.adminForm.value.username,
        password: this.adminForm.value.password,
        role: 'ADMIN'
      }
    };

    this.underwriterService.updateUnderwriter(this.adminId, updatedAdmin).subscribe({
      next: () => {
        this.successMessage = 'Profile updated successfully';
        this.errorMessage = '';
      },
      error: () => {
        this.errorMessage = 'Error updating profile';
        this.successMessage = '';
      }
    });
  }
}