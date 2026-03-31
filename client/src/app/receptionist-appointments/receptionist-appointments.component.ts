import { Component, OnInit } from '@angular/core';
import { HttpService } from '../../services/http.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-receptionist-appointments',
  templateUrl: './receptionist-appointments.component.html',
  styleUrls: ['./receptionist-appointments.component.scss'],
  providers: [DatePipe]
})
export class ReceptionistAppointmentsComponent implements OnInit {
  appointmentList: any[] = [];
  itemForm: FormGroup;
  successMessage: string = '';
  errorMessage: string = '';
  isLoading: boolean = false;
  isRescheduling: boolean = false;

  constructor(
    public httpService: HttpService,
    private formBuilder: FormBuilder,
    private datePipe: DatePipe
  ) {
    this.itemForm = this.formBuilder.group({
      id: ['', [Validators.required]],
      time: ['', [Validators.required]]
    });
  }

  ngOnInit(): void {
    this.getAppointments();
  }

  getAppointments() {
    this.isLoading = true;
    this.httpService.getAllAppointments().subscribe({
      next: (data: any) => {
        this.appointmentList = data;
        this.isLoading = false;
      },
      error: () => { this.isLoading = false; }
    });
  }

  onSubmit() {
    if (this.itemForm.invalid) return;
    this.isRescheduling = true;
    const formattedTime = this.datePipe.transform(this.itemForm.controls['time'].value, 'yyyy-MM-dd HH:mm:ss');
    const appointmentId = this.itemForm.controls['id'].value;

    this.httpService.reScheduleAppointment(appointmentId, { time: formattedTime }).subscribe({
      next: () => {
        this.isRescheduling = false;
        this.successMessage = 'Appointment rescheduled successfully!';
        this.itemForm.reset();
        this.getAppointments();
      },
      error: () => {
        this.isRescheduling = false;
        this.errorMessage = 'Failed to reschedule appointment.';
      }
    });
  }
}
