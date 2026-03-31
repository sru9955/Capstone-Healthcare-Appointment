import { Component, OnInit } from '@angular/core';
import { HttpService } from '../../services/http.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-schedule-appointment',
  templateUrl: './schedule-appointment.component.html',
  styleUrls: ['./schedule-appointment.component.scss']
})
export class ScheduleAppointmentComponent implements OnInit {
  itemForm: FormGroup;
  successMessage: string = '';
  errorMessage: string = '';
  isLoading: boolean = false;
  doctors: any[] = [];

  constructor(public httpService: HttpService, private formBuilder: FormBuilder) {
    this.itemForm = this.formBuilder.group({
      patientId: ['', [Validators.required]],
      doctorId: ['', [Validators.required]],
      time: ['', [Validators.required]]
    });
  }

  ngOnInit(): void {
    this.loadDoctors();
    const userId = localStorage.getItem('userId');
    if (userId) {
      this.itemForm.patchValue({ patientId: userId });
    }
  }

  loadDoctors() {
    this.httpService.getDoctors().subscribe({
      next: (data: any) => { this.doctors = data; },
      error: () => {}
    });
  }

  onSubmit() {
    if (this.itemForm.invalid) return;
    this.isLoading = true;
    this.httpService.ScheduleAppointment(this.itemForm.value).subscribe({
      next: () => {
        this.isLoading = false;
        this.successMessage = 'Appointment scheduled successfully!';
        this.itemForm.reset();
      },
      error: () => {
        this.isLoading = false;
        this.errorMessage = 'Failed to schedule appointment.';
      }
    });
  }
}
