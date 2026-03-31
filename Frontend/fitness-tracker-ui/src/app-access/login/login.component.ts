import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FitnessApiService } from '../../app/services/fitness-api.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  standalone: false
})
export class LoginComponent {
  authMode: 'login' | 'register' = 'login';
  loginForm = {
    email: '',
    password: ''
  };
  registerForm = {
    name: '',
    email: '',
    password: ''
  };

  isLoadingAuth = false;
  errorMessage = '';
  successMessage = '';

  constructor(
    private readonly api: FitnessApiService,
    private readonly router: Router
  ) {
    // if (this.api.isLoggedIn()) {
    //   this.router.navigate(['/dashboard']);
    // }
  }

  setAuthMode(mode: 'login' | 'register'): void {
    this.authMode = mode;
    this.clearMessages();
  }

  register(): void {
    this.isLoadingAuth = true;
    this.clearMessages();

    this.api.register(this.registerForm).subscribe({
      next: () => {
        this.isLoadingAuth = false;
        this.successMessage = 'Registration successful. Please login.';
        this.authMode = 'login';
        this.loginForm.email = this.registerForm.email;
        this.loginForm.password = '';
        this.registerForm.password = '';
      },
      error: (error) => {
        this.isLoadingAuth = false;
        this.errorMessage = this.extractErrorMessage(error, 'Registration failed.');
      }
    });
  }

  login(): void {
    this.isLoadingAuth = true;
    this.clearMessages();

    this.api.login(this.loginForm).subscribe({
      next: (response) => {
        this.isLoadingAuth = false;
        this.api.setToken(response.accessToken);
        this.router.navigate(['/dashboard']);
      },
      error: (error) => {
        this.isLoadingAuth = false;
        this.errorMessage = this.extractErrorMessage(error, 'Login failed.');
      }
    });
  }

  private extractErrorMessage(error: unknown, fallback: string): string {
    const typedError = error as { error?: unknown };
    if (typeof typedError?.error === 'string' && typedError.error.length > 0) {
      return typedError.error;
    }
    return fallback;
  }

  private clearMessages(): void {
    this.errorMessage = '';
    this.successMessage = '';
  }
}
