import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { UnderwriterService } from '../../../services/underwriter.service';
import { Underwriter } from '../../../models/underwriter.model';

@Component({
  selector: 'app-manage-underwriters',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './manage-underwriters.component.html',
  styleUrls: ['./manage-underwriters.component.css']
})
export class ManageUnderwritersComponent implements OnInit {
  underwriters: Underwriter[] = [];
  selectedUnderwriter: Underwriter | null = null;
  updateForm!: FormGroup;
  registerForm!: FormGroup;
  showRegisterForm = false;
  successMessage: string | null = null;
  errorMessage: string | null = null;

  constructor(private underwriterService: UnderwriterService, private fb: FormBuilder) {}

  ngOnInit(): void {
    this.fetchAll();

    this.updateForm = this.fb.group({
      name: ['', Validators.required],
      dob: ['', Validators.required],
      joiningDate: ['', Validators.required],
      username: ['', Validators.required],
      password: ['', Validators.required],
    });

    this.registerForm = this.fb.group({
      name: ['', Validators.required],
      dob: ['', Validators.required],
      joiningDate: ['', Validators.required],
      username: ['', Validators.required],
      password: ['', Validators.required],
    });
  }

  fetchAll(): void {
    this.underwriterService.getAllUnderwriters().subscribe(data => this.underwriters = data);
  }

  registerUnderwriter(): void {
    if (this.registerForm.invalid) return;

    const newUw: Underwriter = {
      name: this.registerForm.value.name,
      dob: this.registerForm.value.dob,
      joiningDate: this.registerForm.value.joiningDate,
      login: {
        username: this.registerForm.value.username,
        password: this.registerForm.value.password,
        role: 'UNDERWRITER'
      }
    };

    this.underwriterService.register(newUw).subscribe({
      next: () => {
        this.successMessage = 'Underwriter registered successfully';
        this.fetchAll();
        this.registerForm.reset();
        this.showRegisterForm = false;
      },
      error: () => {
        this.errorMessage = 'Failed to register underwriter';
      }
    });
  }

  getAllUnderwriters() {
    this.underwriterService.getAllUnderwriters().subscribe({
      next: (res) => {
        this.underwriters = res;
        this.errorMessage = '';
      },
      error: () => {
        this.errorMessage = 'Error fetching underwriters';
      }
    });
  }

  selectUnderwriter(uw: Underwriter) {
    this.selectedUnderwriter = uw;
    this.updateForm.patchValue({
      name: uw.name,
      dob: uw.dob,
      joiningDate: uw.joiningDate,
      username: uw.login.username,
      password: uw.login.password
    });
    this.successMessage = '';
    this.errorMessage = '';
  }

  updateUnderwriter() {
    if (!this.selectedUnderwriter) return;

    const updatedData: Underwriter = {
      underwriterId: this.selectedUnderwriter.underwriterId,
      name: this.updateForm.value.name,
      dob: this.updateForm.value.dob,
      joiningDate: this.updateForm.value.joiningDate,
      login: {
        loginId: this.selectedUnderwriter.login.loginId,
        username: this.updateForm.value.username,
        password: this.updateForm.value.password,
        role: this.selectedUnderwriter.login.role
      }
    };

    this.underwriterService.updateUnderwriter(this.selectedUnderwriter.underwriterId!, updatedData).subscribe({
      next: () => {
        this.successMessage = 'Underwriter updated successfully';
        this.errorMessage = '';
        this.getAllUnderwriters();
        this.selectedUnderwriter = null;
      },
      error: () => {
        this.errorMessage = 'Error updating underwriter';
        this.successMessage = '';
      }
    });
  }

  deleteUnderwriter(id: number) {
    if (!confirm('Are you sure you want to delete this underwriter?')) return;

    this.underwriterService.deleteUnderwriter(id).subscribe({
      next: () => {
        this.successMessage = 'Underwriter deleted successfully';
        this.errorMessage = '';
        this.getAllUnderwriters();
      },
      error: () => {
        this.errorMessage = 'Error deleting underwriter';
        this.successMessage = '';
      }
    });
  }
}