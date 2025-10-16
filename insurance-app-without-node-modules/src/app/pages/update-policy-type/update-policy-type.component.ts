import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { VehicleService } from '../../services/vehicle.service';
import { Vehicle } from '../../models/vehicle.model';

@Component({
  selector: 'app-update-policy-type',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './update-policy-type.component.html',
  styleUrls: ['./update-policy-type.component.css']
})
export class UpdatePolicyTypeComponent {
  searchForm: FormGroup;
  policyForm: FormGroup;
  policy: Vehicle | null = null;
  successMessage = '';
  errorMessage = '';

  constructor(private fb: FormBuilder, private vehicleService: VehicleService) {
    this.searchForm = this.fb.group({
      policyId: ['', [Validators.required, Validators.min(1)]]
    });

    this.policyForm = this.fb.group({
      policyType: ['FULL', Validators.required]
    });
  }

  searchPolicy() {
    if (this.searchForm.invalid) return;

    const policyId = this.searchForm.value.policyId;
    this.vehicleService.getVehicleById(policyId).subscribe({
      next: (res) => {
        this.policy = res;
        this.policyForm.patchValue({ policyType: res.policyType });
        this.successMessage = '';
        this.errorMessage = '';
      },
      error: () => {
        this.errorMessage = 'Policy not found! Please check the Policy ID.';
        this.policy = null;
        this.successMessage = '';
      }
    });
  }

  updatePolicyType() {
    if (!this.policy) return;

    const newType = this.policyForm.get('policyType')!.value;

    this.vehicleService.updatePolicyType(this.policy.policyId!, newType).subscribe({
      next: (res) => {
        this.policy = res;
        this.successMessage = 'Policy type updated successfully!';
        this.errorMessage = '';
      },
      error: () => {
        this.errorMessage = 'Error updating policy type. Please try again.';
        this.successMessage = '';
      }
    });
  }
}