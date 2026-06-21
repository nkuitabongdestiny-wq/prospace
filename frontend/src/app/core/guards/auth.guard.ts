import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { toObservable } from '@angular/core/rxjs-interop';
import { filter, map, take } from 'rxjs';
import { AuthService } from '../services/auth.service';

// Functional guard (the modern Angular style, paired with standalone
// components) — equivalent of the React <ProtectedRoute> wrapper.
//
// IMPORTANT: on a hard page refresh, the guard can run before the root
// component's one-time session bootstrap (AuthService.bootstrap()) has
// resolved. If we only checked isAuthenticated() synchronously, a
// logged-in user refreshing /dashboard would get bounced to /login
// because the token hasn't been verified against the server yet.
// So we wait for auth.loading() to become false before deciding.
export const authGuard: CanActivateFn = (route, state) => {
  const auth = inject(AuthService);
  const router = inject(Router);

  return toObservable(auth.loading).pipe(
    filter((loading) => !loading),
    take(1),
    map(() => {
      if (auth.isAuthenticated()) {
        return true;
      }
      return router.createUrlTree(['/login'], { queryParams: { redirectTo: state.url } });
    })
  );
};
