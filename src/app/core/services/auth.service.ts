import { Injectable, signal, computed, inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { Router } from '@angular/router';
import { tap } from 'rxjs/operators';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';

export interface User {
  _id: string;
  name: string;
  email: string;
  role: 'user' | 'admin';
  createdAt?: string;
}

export interface AuthResponse {
  token: string;
  user: User;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly api = inject(ApiService);
  private readonly router = inject(Router);
  private readonly platformId = inject(PLATFORM_ID);

  private readonly _currentUser = signal<User | null>(null);
  private readonly _token = signal<string | null>(null);

  readonly currentUser = this._currentUser.asReadonly();
  readonly token = this._token.asReadonly();
  readonly isLoggedIn = computed(() => !!this._currentUser());
  readonly isAdmin = computed(() => this._currentUser()?.role === 'admin');

  constructor() {
    if (isPlatformBrowser(this.platformId)) {
      const stored = localStorage.getItem('ayurveda_user');
      const storedToken = localStorage.getItem('ayurveda_token');
      if (stored && storedToken) {
        try {
          this._currentUser.set(JSON.parse(stored));
          this._token.set(storedToken);
        } catch { /* ignore */ }
      }
    }
  }

  login(email: string, password: string): Observable<AuthResponse> {
    return this.api.post<AuthResponse>('/users/login', { email, password }).pipe(
      tap(res => this.persist(res))
    );
  }

  register(name: string, email: string, password: string): Observable<AuthResponse> {
    return this.api.post<AuthResponse>('/users/register', { name, email, password }).pipe(
      tap(res => this.persist(res))
    );
  }

  forgotPassword(email: string): Observable<{ message: string }> {
    return this.api.post<{ message: string }>('/users/forgot-password', { email });
  }

  logout(): void {
    this._currentUser.set(null);
    this._token.set(null);
    if (isPlatformBrowser(this.platformId)) {
      localStorage.removeItem('ayurveda_user');
      localStorage.removeItem('ayurveda_token');
    }
    this.router.navigate(['/auth/login']);
  }

  private persist(res: AuthResponse): void {
    this._currentUser.set(res.user);
    this._token.set(res.token);
    if (isPlatformBrowser(this.platformId)) {
      localStorage.setItem('ayurveda_user', JSON.stringify(res.user));
      localStorage.setItem('ayurveda_token', res.token);
    }
  }
}
