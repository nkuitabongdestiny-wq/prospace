import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink, ActivatedRoute } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { getErrorMessage } from '../../core/services/get-error-message';
import { InputField } from '../../shared/components/input-field/input-field';
import { Button } from '../../shared/components/button/button';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, RouterLink, InputField, Button],
  templateUrl: './login.html',
})
export class Login {
  email = '';
  password = '';
  error = '';
  submitting = false;

  constructor(
    private auth: AuthService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  handleSubmit(): void {
    this.error = '';

    if (!this.email.trim() || !this.password) {
      this.error = 'Please enter both email and password.';
      return;
    }

    this.submitting = true;
    this.auth.login({ email: this.email, password: this.password }).subscribe({
      next: () => {
        this.submitting = false;
        const redirectTo = this.route.snapshot.queryParamMap.get('redirectTo') || '/';
        this.router.navigateByUrl(redirectTo);
      },
      error: (err) => {
        this.submitting = false;
        this.error = getErrorMessage(err);
      },
    });
  }
}
