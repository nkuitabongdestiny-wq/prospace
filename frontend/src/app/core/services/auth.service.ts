import { Injectable, signal, computed } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import {
  AuthResponse,
  LoginPayload,
  MeResponse,
  RegisterPayload,
  UpdatePasswordPayload,
  UpdateProfilePayload,
  User,
} from '../models/user.model';

const TOKEN_KEY = 'propspace_token';

// Equivalent of the React AuthContext, but using Angular Signals
// instead of useState/useContext. Any component can inject this
// service and read `user()` / `isAuthenticated()` reactively —
// no provider wrapper needed, Angular's DI handles that.
@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly userSignal = signal<User | null>(null);
  private readonly loadingSignal = signal<boolean>(true); // true while checking for an existing session

  readonly user = this.userSignal.asReadonly();
  readonly loading = this.loadingSignal.asReadonly();
  readonly isAuthenticated = computed(() => this.userSignal() !== null);

  constructor(private http: HttpClient) {}

  // Called once from app initialization (see app.config.ts APP_INITIALIZER
  // or a root component bootstrap) — mirrors the "run network request
  // exactly once on mount" pattern from the React version.
  bootstrap(): Observable<MeResponse> | null {
    const token = this.getToken();
    if (!token) {
      this.loadingSignal.set(false);
      return null;
    }

    return this.http.get<MeResponse>('/api/auth/me').pipe(
      tap({
        next: (res) => {
          this.userSignal.set(res.data.user);
          this.loadingSignal.set(false);
        },
        error: () => {
          this.clearToken();
          this.loadingSignal.set(false);
        },
      })
    );
  }

  login(payload: LoginPayload): Observable<AuthResponse> {
    return this.http.post<AuthResponse>('/api/auth/login', payload).pipe(
      tap((res) => {
        this.setToken(res.data.token);
        this.userSignal.set(res.data.user);
      })
    );
  }

  register(payload: RegisterPayload): Observable<AuthResponse> {
    return this.http.post<AuthResponse>('/api/auth/register', payload).pipe(
      tap((res) => {
        this.setToken(res.data.token);
        this.userSignal.set(res.data.user);
      })
    );
  }

  updateProfile(payload: UpdateProfilePayload): Observable<MeResponse> {
    return this.http.put<MeResponse>('/api/users/me', payload).pipe(
      tap((res) => this.userSignal.set(res.data.user))
    );
  }

  updatePassword(payload: UpdatePasswordPayload): Observable<{ success: boolean; message: string }> {
    return this.http.put<{ success: boolean; message: string }>('/api/users/me/password', payload);
  }

  logout(): void {
    this.clearToken();
    this.userSignal.set(null);
  }

  getToken(): string | null {
    return localStorage.getItem(TOKEN_KEY);
  }

  private setToken(token: string): void {
    localStorage.setItem(TOKEN_KEY, token);
  }

  private clearToken(): void {
    localStorage.removeItem(TOKEN_KEY);
  }
}
