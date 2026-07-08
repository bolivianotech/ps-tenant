import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { User } from '../models/user';
import { AuthResponse } from '../models/auth-response';
import { ApiService } from './api.service';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly router = inject(Router);
  private readonly api = inject(ApiService);

  private readonly _user = signal<User | null>(null);
  private readonly _token = signal<string | null>(null);
  private readonly _isAuthenticated = signal(false);

  readonly user = this._user.asReadonly();
  readonly token = this._token.asReadonly();
  readonly isAuthenticated = this._isAuthenticated.asReadonly();



  constructor() {
    this.restoreSession();
  }

  login(email: string, password: string) {
    return this.http.post<AuthResponse>(`${this.api.baseUrl}/login`, { email, password });
  }

  setSession(auth: AuthResponse): void {
    this._user.set(auth.user);
    this._token.set(auth.token);
    this._isAuthenticated.set(true);
    localStorage.setItem('auth_token', auth.token);
    localStorage.setItem('auth_user', JSON.stringify(auth.user));
  }

  logout(): void {
    this.http.post(`${this.api.baseUrl}/logout`, {}).subscribe({
      error: () => {},
      complete: () => this.clearSession(),
    });
    this.clearSession();
  }

  private clearSession(): void {
    this._user.set(null);
    this._token.set(null);
    this._isAuthenticated.set(false);
    localStorage.removeItem('auth_token');
    localStorage.removeItem('auth_user');
    this.router.navigate(['/login']);
  }

  private restoreSession(): void {
    const token = localStorage.getItem('auth_token');
    const raw = localStorage.getItem('auth_user');
    if (!token || !raw) return;
    try {
      const user = JSON.parse(raw) as User;
      this._user.set(user);
      this._token.set(token);
      this._isAuthenticated.set(true);
    } catch {
      this.clearSession();
    }
  }
}
