import { Component, OnInit } from '@angular/core';
import { HttpService } from '../../services/http.service';

@Component({
  selector: 'app-doctor-appointment',
  templateUrl: './doctor-appointment.component.html',
  styleUrls: ['./doctor-appointment.component.scss']
})
export class DoctorAppointmentComponent implements OnInit {
  appointmentList: any[] = [];
  isLoading: boolean = false;

  constructor(public httpService: HttpService) {}

  ngOnInit(): void {
    this.getAppointments();
  }

  getAppointments() {
    const userId = localStorage.getItem('userId');
    this.isLoading = true;
    this.httpService.getAppointmentByDoctor(userId).subscribe({
      next: (data: any) => {
        this.appointmentList = data;
        this.isLoading = false;
      },
      error: () => { this.isLoading = false; }
    });
  }
}
