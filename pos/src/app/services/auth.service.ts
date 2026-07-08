import { HttpClient } from '@angular/common/http';
import { inject, Service, signal } from '@angular/core';
import { AuthResponse } from '../models/auth-response';
import { ApiService } from './api.service';
import { User } from '../models/user';

@Service()
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly api = inject(ApiService);

  private readonly _user= signal<User | null>(null);
  private readonly _token= signal<string | null>(null);
  private readonly _isAutenticated = signal(false);




  login(email:string, password:string) {
    return this.http.post<AuthResponse>(`${this.api.url}/login`,{email,password});
  }

  setSession(auth: AuthResponse){
    this._user.set(auth.user);
    this._token.set(auth.token);
    this._isAutenticated.set(true);
    localStorage.setItem('auth_token',auth.token);
    localStorage.setItem('auth_user', JSON.stringify(auth.user));
  }
}
