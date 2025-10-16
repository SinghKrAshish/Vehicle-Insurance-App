import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UnderwriterService } from '../../../services/underwriter.service';
import { Underwriter } from '../../../models/underwriter.model';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-view-underwriters',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './view-underwriters.component.html',
  styleUrls: ['./view-underwriters.component.css']
})
export class ViewUnderwritersComponent implements OnInit {
  underwriters: Underwriter[] = [];
  searchIdControl = new FormControl('');
  loading = false;
  error: string | null = null;

  constructor(private underwriterService: UnderwriterService) {}

  ngOnInit(): void {
    this.fetchAll();
  }

  fetchAll(): void {
    this.loading = true;
    this.error = null;
    this.searchIdControl.setValue('');
    
    this.underwriterService.getAllUnderwriters().subscribe({
      next: (data) => {
        this.underwriters = data;
        this.loading = false;
      },
      error: () => {
        this.error = 'Failed to load underwriters';
        this.loading = false;
      }
    });
  }

  search(): void {
    const idValue = this.searchIdControl.value?.trim();
    if (!idValue) {
      this.fetchAll();
      return;
    }

    const id = Number(idValue);
    if (isNaN(id)) {
      this.error = 'Please enter a valid numeric ID';
      return;
    }

    this.loading = true;
    this.error = null;
    this.underwriterService.getById(id).subscribe({
      next: (data) => {
        this.underwriters = data ? [data] : [];
        this.loading = false;
      },
      error: () => {
        this.error = `No underwriter found with ID ${id}`;
        this.loading = false;
        this.underwriters = [];
      }
    });
  }
}