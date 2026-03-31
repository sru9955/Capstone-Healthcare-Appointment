import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../environments/environment.development';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class HttpService {
  public serverName = environment.apiUrl;

  constructor(private http: HttpClient, private authService: AuthService) {}

  private getJsonHeaders(): HttpHeaders {
    return new HttpHeaders({ 'Content-Type': 'application/json' });
  }

  private getAuthHeaders(): HttpHeaders {
    const token = this.authService.getToken();
    return new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    });
  }

  registerPatient(data: any): Observable<any> {
    return this.http.post(`${this.serverName}/api/patient/register`, data, { headers: this.getJsonHeaders() });
  }

  registerDoctors(data: any): Observable<any> {
    return this.http.post(`${this.serverName}/api/doctors/register`, data, { headers: this.getJsonHeaders() });
  }

  registerReceptionist(data: any): Observable<any> {
    return this.http.post(`${this.serverName}/api/receptionist/register`, data, { headers: this.getJsonHeaders() });
  }

  Login(data: any): Observable<any> {
    return this.http.post(`${this.serverName}/api/user/login`, data, { headers: this.getJsonHeaders() });
  }

  getDoctors(): Observable<any> {
    return this.http.get(`${this.serverName}/api/patient/doctors`, { headers: this.getAuthHeaders() });
  }

  ScheduleAppointment(data: any): Observable<any> {
    const { patientId, doctorId, time } = data;
    return this.http.post(
      `${this.serverName}/api/patient/appointment?patientId=${patientId}&doctorId=${doctorId}`,
      { time },
      { headers: this.getAuthHeaders() }
    );
  }

  ScheduleAppointmentByReceptionist(data: any): Observable<any> {
    const { patientId, doctorId, time } = data;
    return this.http.post(
      `${this.serverName}/api/receptionist/appointment?patientId=${patientId}&doctorId=${doctorId}`,
      { time },
      { headers: this.getAuthHeaders() }
    );
  }

  reScheduleAppointment(appointmentId: number, data: any): Observable<any> {
    return this.http.put(
      `${this.serverName}/api/receptionist/appointment-reschedule/${appointmentId}`,
      data,
      { headers: this.getAuthHeaders() }
    );
  }

  getAllAppointments(): Observable<any> {
    return this.http.get(`${this.serverName}/api/receptionist/appointments`, { headers: this.getAuthHeaders() });
  }

  getAppointmentByDoctor(doctorId: any): Observable<any> {
    return this.http.get(`${this.serverName}/api/doctor/appointments?doctorId=${doctorId}`, { headers: this.getAuthHeaders() });
  }

  getAppointmentByPatient(patientId: any): Observable<any> {
    return this.http.get(`${this.serverName}/api/patient/appointments?patientId=${patientId}`, { headers: this.getAuthHeaders() });
  }

  updateDoctorAvailability(doctorId: any, availability: string): Observable<any> {
    return this.http.post(
      `${this.serverName}/api/doctor/availability?doctorId=${doctorId}&availability=${availability}`,
      {},
      { headers: this.getAuthHeaders() }
    );
  }
}
