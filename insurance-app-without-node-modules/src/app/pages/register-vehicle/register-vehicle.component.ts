import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { VehicleService } from '../../services/vehicle.service';
import { Vehicle } from '../../models/vehicle.model';

@Component({
  selector: 'app-register-vehicle',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './register-vehicle.component.html',
  styleUrls: ['./register-vehicle.component.css']
})
export class RegisterVehicleComponent {
  vehicleForm: FormGroup;
  successMessage = '';
  errorMessage = '';

  constructor(private fb: FormBuilder, private vehicleService: VehicleService) {
    this.vehicleForm = this.fb.group({
      vehicleNo: ['', [Validators.required, Validators.maxLength(10)]],
      vehicleType: ['FOUR_WHEELER', Validators.required],
      customerName: ['', [Validators.required, Validators.maxLength(50)]],
      engineNo: ['', Validators.required],
      chasisNo: ['', Validators.required],
      phoneNo: ['', [Validators.required, Validators.pattern(/^\d{10}$/)]],
      policyType: ['FULL', Validators.required],
      fromDate: ['', Validators.required],
      toDate: ['', Validators.required],
      premiumAmount: ['', [Validators.required, Validators.min(0)]],
      vehicleValue: ['', [Validators.required, Validators.min(0)]],
      underwriterId: ['', [Validators.required, Validators.min(1)]]
    });
  }

  onSubmit() {
    if (this.vehicleForm.valid) {
      const formValue = this.vehicleForm.value;

      const vehicle: Vehicle = {
        vehicleNo: formValue.vehicleNo,
        vehicleType: formValue.vehicleType,
        customerName: formValue.customerName,
        engineNo: +formValue.engineNo,
        chasisNo: +formValue.chasisNo,
        phoneNo: formValue.phoneNo,
        policyType: formValue.policyType,
        fromDate: formValue.fromDate,
        toDate: formValue.toDate,
        premiumAmount: +formValue.premiumAmount,
        vehicleValue: +formValue.vehicleValue,
        underWriter: { underwriterId: +formValue.underwriterId }
      };

      this.vehicleService.registerVehicle(vehicle).subscribe({
        next: () => {
          this.successMessage = 'Vehicle registered successfully!';
          this.errorMessage = '';
          this.vehicleForm.reset({
            vehicleType: 'FOUR_WHEELER',
            policyType: 'FULL'
          });
        },
        error: () => {
          this.errorMessage = 'Error while registering vehicle. Please try again.';
          this.successMessage = '';
        }
      });
    }
  }
}