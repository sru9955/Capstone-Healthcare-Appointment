import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { HttpService } from '../../services/http.service';

@Component({
  selector: 'app-registration',
  templateUrl: './registration.component.html',
})
export class RegistrationComponent implements OnInit {
  itemForm: FormGroup;
  successMessage: string = '';
  errorMessage: string = '';
  isLoading: boolean = false;

  constructor(
    private formBuilder: FormBuilder,
    private httpService: HttpService,
    private router: Router
  ) {
    this.itemForm = this.formBuilder.group({
      username: ['', [Validators.required]],
      password: ['', [Validators.required]],
      email: ['', [Validators.required, Validators.email]],
      role: ['', [Validators.required]],
      specialty: [''],
      availability: ['']
    });
  }

  ngOnInit(): void {
    this.itemForm.get('role')?.valueChanges.subscribe((role: string) => {
      if (role === 'DOCTOR') {
        this.itemForm.get('specialty')?.setValidators([Validators.required]);
        this.itemForm.get('availability')?.setValidators([Validators.required]);
      } else {
        this.itemForm.get('specialty')?.clearValidators();
        this.itemForm.get('availability')?.clearValidators();
      }
      this.itemForm.get('specialty')?.updateValueAndValidity();
      this.itemForm.get('availability')?.updateValueAndValidity();
    });
  }

  onSubmit() {
    if (this.itemForm.invalid) return;
    this.isLoading = true;
    this.errorMessage = '';
    this.successMessage = '';

    const role = this.itemForm.value.role;
    let request$;

    if (role === 'PATIENT') {
      request$ = this.httpService.registerPatient(this.itemForm.value);
    } else if (role === 'DOCTOR') {
      request$ = this.httpService.registerDoctors(this.itemForm.value);
    } else if (role === 'RECEPTIONIST') {
      request$ = this.httpService.registerReceptionist(this.itemForm.value);
    } else {
      this.isLoading = false;
      return;
    }

    request$.subscribe({
      next: () => {
        this.isLoading = false;
        this.successMessage = 'Registration successful! Please login.';
        this.itemForm.reset();
        setTimeout(() => this.router.navigateByUrl('/login'), 1500);
      },
      error: (err: any) => {
        this.isLoading = false;
        this.errorMessage = 'Registration failed. Please try again.';
      }
    });
  }
}
