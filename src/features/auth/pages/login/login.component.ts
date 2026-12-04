import { CommonModule } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../../app/services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {

  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private router = inject(Router);

  form = this.fb.nonNullable.group({
    email:['',[Validators.required,Validators.email]],
    password:['',Validators.required]
  });

  showPassword = signal(false);
  errorMessage = signal('');

  
  onSubmit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.errorMessage.set('');
    const { email, password } = this.form.getRawValue();

    this.authService.login({email, password}).subscribe({
      next: () => this.router.navigate(['/today']),
      error: () => this.errorMessage.set('Correo o contraseña incorrectos.')
    });
  }

}
