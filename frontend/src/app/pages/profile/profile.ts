import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../core/services/auth.service';
import { getErrorMessage } from '../../core/services/get-error-message';
import { InputField } from '../../shared/components/input-field/input-field';
import { Button } from '../../shared/components/button/button';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [FormsModule, InputField, Button],
  templateUrl: './profile.html',
})
export class Profile {
  username: string;
  phone: string;
  avatarUrl: string;
  profileSaving = false;
  profileMessage = '';
  profileError = '';

  oldPassword = '';
  newPassword = '';
  passwordSaving = false;
  passwordMessage = '';
  passwordError = '';

  constructor(public auth: AuthService) {
    const user = this.auth.user();
    this.username = user?.username ?? '';
    this.phone = user?.phone ?? '';
    this.avatarUrl = user?.avatarUrl ?? '';
  }

  handleProfileSubmit(): void {
    this.profileMessage = '';
    this.profileError = '';
    this.profileSaving = true;

    this.auth
      .updateProfile({ username: this.username, phone: this.phone, avatarUrl: this.avatarUrl })
      .subscribe({
        next: () => {
          this.profileSaving = false;
          this.profileMessage = 'Profile updated successfully.';
        },
        error: (err) => {
          this.profileSaving = false;
          this.profileError = getErrorMessage(err);
        },
      });
  }

  handlePasswordSubmit(): void {
    this.passwordMessage = '';
    this.passwordError = '';

    if (this.newPassword.length < 6) {
      this.passwordError = 'New password must be at least 6 characters.';
      return;
    }

    this.passwordSaving = true;
    this.auth
      .updatePassword({ oldPassword: this.oldPassword, newPassword: this.newPassword })
      .subscribe({
        next: () => {
          this.passwordSaving = false;
          this.passwordMessage = 'Password updated successfully.';
          this.oldPassword = '';
          this.newPassword = '';
        },
        error: (err) => {
          this.passwordSaving = false;
          this.passwordError = getErrorMessage(err);
        },
      });
  }
}
