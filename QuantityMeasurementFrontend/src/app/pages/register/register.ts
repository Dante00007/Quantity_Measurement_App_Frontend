import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { RegisterData } from '../../model/register.model';
import { email, form, FormField, minLength, required } from '@angular/forms/signals';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormField, RouterLink],
  templateUrl: './register.html',
  styleUrls: ['./register.css']
})
export class Register {
  authService = inject(AuthService);
  router = inject(Router);

  registerModel = signal<RegisterData>({ fullname: '', email: '', password: '', phone: '' });

  errorMessage = signal<string | null>(null);
  isLoading = signal(false);

  registerForm = form(this.registerModel, (schemaPath) => {
    required(schemaPath.fullname, { message: 'Full name is required.' });
    required(schemaPath.email, { message: 'Email is required.' });
    email(schemaPath.email, { message: 'Please enter a valid email address.' });
    required(schemaPath.password, { message: 'Password is required.' });
    minLength(schemaPath.password, 6, { message: 'Password must be at least 6 characters.' });
    required(schemaPath.phone, { message: 'Phone number is required.' });
    minLength(schemaPath.phone, 10, { message: 'Please enter a valid 10-digit phone number.' });
  });

  onSumbit(event: Event) {
    event.preventDefault();
    if (this.registerForm().invalid() || this.isLoading()) {
      return;
    }

    this.isLoading.set(true);
    this.errorMessage.set(null);

    this.authService.register(this.registerModel()).subscribe({
      next: (response) => {
        console.log('Registration successful:', response);
        this.router.navigate(['/login']);
      },
      error: (error) => {
        this.isLoading.set(false);
        this.errorMessage.set(error.error?.message || 'Registration failed. Please try again.');
      }
    });
  }

}