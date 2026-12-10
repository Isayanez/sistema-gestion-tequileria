import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

import { AuthService } from '../../core/services/auth';

@Component({
  selector: 'app-register',
  imports: [
    ReactiveFormsModule,
    RouterLink,
  ],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {
  private readonly fb = inject(FormBuilder);
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);

  readonly loading = signal(false);
  readonly error = signal('');

  readonly registerForm = this.fb.nonNullable.group({
    fullName: [
      '',
      Validators.required,
    ],

    email: [
      '',
      [
        Validators.required,
        Validators.email,
      ],
    ],

    password: [
      '',
      [
        Validators.required,
        Validators.minLength(6),
      ],
    ],
  });

  register(): void {
    if (this.registerForm.invalid) {
      this.registerForm.markAllAsTouched();
      return;
    }

    this.loading.set(true);
    this.error.set('');

    const raw = this.registerForm.getRawValue();
    const payload = {
      fullName: raw.fullName,
      email: raw.email,
      password: raw.password,
    };

    this.authService
      .register(payload)
      .subscribe({
        next: () => {
          this.loading.set(false);
          this.router.navigateByUrl('/');
        },
        error: (error) => {
          this.loading.set(false);

          const message = error?.error?.message;

          this.error.set(
            Array.isArray(message)
              ? message.join('. ')
              : (message ?? 'No se pudo registrar el usuario'),
          );
        },
      });
  }
}
