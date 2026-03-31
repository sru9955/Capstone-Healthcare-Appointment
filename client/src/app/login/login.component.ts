import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { HttpService } from '../../services/http.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent implements OnInit {
  itemForm: FormGroup;
  errorMessage: string = '';
  isLoading: boolean = false;

  constructor(
    private formBuilder: FormBuilder,
    private httpService: HttpService,
    private authService: AuthService,
    private router: Router
  ) {
    this.itemForm = this.formBuilder.group({
      username: ['', [Validators.required]],
      password: ['', [Validators.required]]
    });
  }

  ngOnInit(): void {}

  onSubmit() {
    if (this.itemForm.invalid) return;
    this.isLoading = true;
    this.httpService.Login(this.itemForm.value).subscribe({
      next: (data: any) => {
        this.authService.saveToken(data.token);
        this.authService.SetRole(data.role);
        this.authService.saveUserId(data.userId);
        this.isLoading = false;
        const role = data.role;
        if (role === 'PATIENT') this.router.navigateByUrl('/patient-appointment');
        else if (role === 'DOCTOR') this.router.navigateByUrl('/doctor-appointment');
        else if (role === 'RECEPTIONIST') this.router.navigateByUrl('/receptionist-appointments');
        else this.router.navigateByUrl('/dashboard');
      },
      error: (err: any) => {
        this.isLoading = false;
        this.errorMessage = 'Invalid username or password';
      }
    });
  }
}
