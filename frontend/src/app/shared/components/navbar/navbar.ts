import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { Button } from '../button/button';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, Button],
  templateUrl: './navbar.html',
})
export class Navbar {
  constructor(public auth: AuthService, private router: Router) {}

  handleLogout(): void {
    this.auth.logout();
    this.router.navigate(['/login']);
  }
}
