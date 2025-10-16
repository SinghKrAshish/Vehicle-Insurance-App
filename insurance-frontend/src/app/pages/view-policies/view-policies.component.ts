import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { VehicleService } from '../../services/vehicle.service';
import { Vehicle } from '../../models/vehicle.model';

@Component({
  selector: 'app-view-policies',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './view-policies.component.html',
  styleUrls: ['./view-policies.component.css']
})
export class ViewPoliciesComponent implements OnInit {
  policies: Vehicle[] = [];
  searchForm: FormGroup;
  errorMessage = '';

  constructor(private vehicleService: VehicleService, private fb: FormBuilder) {
    this.searchForm = this.fb.group({
      policyId: ['']
    });
  }

  ngOnInit(): void {
    this.getAllPolicies();
  }

  getAllPolicies() {
    this.vehicleService.getAllVehicles().subscribe({
      next: (res) => {
        this.policies = res;
        this.errorMessage = '';
        this.searchForm.reset();
      },
      error: () => {
        this.errorMessage = 'Error fetching policies';
        this.policies = [];
      }
    });
  }

  searchPolicy() {
    const policyId = this.searchForm.value.policyId;
    if (!policyId) {
      this.getAllPolicies();
      return;
    }

    this.vehicleService.getVehicleById(policyId).subscribe({
      next: (res) => {
        this.policies = [res];
        this.errorMessage = '';
      },
      error: () => {
        this.policies = [];
        this.errorMessage = 'Policy not found';
      }
    });
  }
}