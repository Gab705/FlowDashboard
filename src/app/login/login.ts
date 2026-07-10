import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { Auth } from '../auth';

@Component({
  selector: 'app-login',
  standalone : true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
    credentials = {
      email : '',
      password: ''
    };

    errorMessage: string = '';
    isLoading: boolean = false;
    showPassword: boolean = false;

    constructor(
      private auth: Auth,
      private router : Router
    ) {}

    onSubmit() {
    this.errorMessage = '';
    this.isLoading = true;

    this.auth.login(this.credentials).subscribe({
        next: (response) => {
          const token = response.data?.token;
          if (token) {
            this.auth.saveToken(token);
          }
          this.isLoading = false;
          this.router.navigate(['/dashboard']);
        },
        error: (error) => {
          this.errorMessage = error.error?.message || 'Email ou mot de passe incorrect';
          this.isLoading = false;
        }
    });
  }

    togglePassword() {
      this.showPassword = !this.showPassword;
    }
}
