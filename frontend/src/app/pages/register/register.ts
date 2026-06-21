import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { getErrorMessage } from '../../core/services/get-error-message';
import { InputField } from '../../shared/components/input-field/input-field';
import { Button } from '../../shared/components/button/button';

interface FieldErrors {
  username?: string;
  email?: string;
  password?: string;
}

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule, RouterLink, InputField, Button],
  templateUrl: './register.html',
})
export class Register {
  username = '';
  email = '';
  password = '';
  fieldErrors: FieldErrors = {};
  error = '';
  submitting = false;

  constructor(private auth: AuthService, private router: Router) {}

  private validate(): boolean {
    const errors: FieldErrors = {};
    if (this.username.trim().length < 3) errors.username = 'Username must be at least 3 characters';
    if (!/^\S+@\S+\.\S+$/.test(this.email)) errors.email = 'Enter a valid email address';
    if (this.password.length < 6) errors.password = 'Password must be at least 6 characters';
    this.fieldErrors = errors;
    return Object.keys(errors).length === 0;
  }

  handleSubmit(): void {
    this.error = '';
    if (!this.validate()) return;

    this.submitting = true;
    this.auth
      .register({ username: this.username, email: this.email, password: this.password })
      .subscribe({
        next: () => {
          this.submitting = false;
          this.router.navigateByUrl('/');
        },
        error: (err) => {
          this.submitting = false;
          this.error = getErrorMessage(err);
        },
      });
  }
}
