import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { VehicleService } from '../../services/vehicle.service';
import { Vehicle } from '../../models/vehicle.model';

@Component({
  selector: 'app-renew-policy',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './renew-policy.component.html',
  styleUrls: ['./renew-policy.component.css']
})
export class RenewPolicyComponent {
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
      claimStatus: ['NO', Validators.required]
    });
  }

  searchPolicy() {
    if (this.searchForm.invalid) return;

    const policyId = this.searchForm.value.policyId;
    this.vehicleService.getVehicleById(policyId).subscribe({
      next: (res) => {
        this.policy = res;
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

  renewPolicy() {
    if (!this.policy) return;

    this.vehicleService.renewPolicy(this.policy.policyId!).subscribe({
      next: (res) => {
        this.successMessage = 'Policy renewed successfully!';
        this.errorMessage = '';
        this.policy = res;
      },
      error: () => {
        this.errorMessage = 'Error while renewing policy. Please try again.';
        this.successMessage = '';
      }
    });
  }
}