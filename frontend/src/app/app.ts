import { Component, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AuthService } from './core/services/auth.service';
import { Navbar } from './shared/components/navbar/navbar';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, Navbar],
  templateUrl: './app.html',
})
export class App implements OnInit {
  constructor(private auth: AuthService) {}

  // Runs the one-time session bootstrap exactly once when the root
  // component mounts — the Angular equivalent of the React
  // AuthProvider's useEffect(() => {...}, []) on initial mount.
  ngOnInit(): void {
    const bootstrap$ = this.auth.bootstrap();
    if (bootstrap$) {
      bootstrap$.subscribe();
    }
  }
}
