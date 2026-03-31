import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { HttpService } from '../../services/http.service';

@Component({
  selector: 'app-doctor-availability',
  templateUrl: './doctor-availability.component.html',
  styleUrls: ['./doctor-availability.component.scss']
})
export class DoctorAvailabilityComponent implements OnInit {
  itemForm: FormGroup;
  successMessage: string = '';
  errorMessage: string = '';
  isLoading: boolean = false;

  constructor(public httpService: HttpService, private formBuilder: FormBuilder) {
    this.itemForm = this.formBuilder.group({
      availability: ['', [Validators.required]]
    });
  }

  ngOnInit(): void {}

  onSubmit() {
    if (this.itemForm.invalid) return;
    this.isLoading = true;
    const doctorId = localStorage.getItem('userId');
    const availability = this.itemForm.value.availability;

    this.httpService.updateDoctorAvailability(doctorId, availability).subscribe({
      next: () => {
        this.isLoading = false;
        this.successMessage = 'Availability updated successfully!';
        this.itemForm.reset();
      },
      error: () => {
        this.isLoading = false;
        this.errorMessage = 'Failed to update availability.';
      }
    });
  }
}
