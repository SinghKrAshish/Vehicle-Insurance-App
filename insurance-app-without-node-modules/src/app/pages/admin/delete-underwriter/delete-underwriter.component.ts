import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { UnderwriterService } from '../../../services/underwriter.service';

@Component({
  selector: 'app-delete-underwriter',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './delete-underwriter.component.html',
  styleUrls: ['./delete-underwriter.component.css']
})
export class DeleteUnderwriterComponent {
  underwriterId: number | null = null;
  successMessage = '';
  errorMessage = '';

  constructor(private underwriterService: UnderwriterService) {}

  deleteUnderwriter() {
    if (!this.underwriterId) {
      this.errorMessage = 'Please enter an Underwriter ID';
      this.successMessage = '';
      return;
    }

    this.underwriterService.deleteUnderwriter(this.underwriterId).subscribe({
      next: () => {
        this.successMessage = `Underwriter with ID ${this.underwriterId} deleted successfully.`;
        this.errorMessage = '';
        this.underwriterId = null;
      },
      error: () => {
        this.errorMessage = 'Error deleting underwriter. Please check if the ID exists.';
        this.successMessage = '';
      }
    });
  }
}