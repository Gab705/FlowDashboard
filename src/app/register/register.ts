import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { Auth } from '../auth';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {
    userData = {
      name: '',
      email: '',
      role: '',
      password: ''
    }

    erroMessage: string = '';
    successMessage: string = '';
    isLoading: boolean = false;
    showpassword: boolean = false;

    constructor(
      private auth: Auth,
      private router: Router
    ) {}

    onSubmit() {
      this.erroMessage = ''; 
      this.successMessage = '';

      if(this.userData.password.length < 8) {
        this.erroMessage = 'Le mot de passe doit contenir au moins 6 caractères';
        return;
      }

      this.isLoading = true;
      const {...registerData } = this.userData;

      this.auth.register(registerData).subscribe({
          next: (response) => {
            this.successMessage = 'Inscription réussie ! Redirection vers la connexion...'
            this.isLoading = false;


            setTimeout(() => {
              this.router.navigate(['/']);
            }, 2000);
          },
          error: (error) => {
            this.erroMessage = error.error?.message || 'Erreur lors de l\'inscription';
            this.isLoading = false;
          }
      });
    }

    togglePassword() {
      this.showpassword = !this.showpassword;
    }
}
