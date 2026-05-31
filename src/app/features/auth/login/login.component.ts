import { Component, OnInit, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { MetaService } from '../../../core/services/meta.service';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, RouterLink],
  template: `
    <div class="bg-white rounded-xl shadow-sm border border-[#c1c8c2]/50 p-8 w-full max-w-sm animate-fade-in-up">
      <h1 class="text-headline-md text-[#012d1d] mb-2 text-center">Welcome Back</h1>
      <p class="text-sm text-[#414844] text-center mb-8">Sign in to your account</p>

      @if (error()) {
        <div class="bg-[#ffdad6] border border-[#ba1a1a]/30 text-[#93000a] rounded-lg px-4 py-3 text-sm mb-6 flex items-center gap-2">
          <span class="material-symbols-outlined text-[18px]">error</span>
          {{ error() }}
        </div>
      }

      <form (ngSubmit)="login()" class="flex flex-col gap-5">
        <div class="flex flex-col gap-1.5">
          <label for="email" class="text-xs font-bold text-[#012d1d] uppercase tracking-wide">Email</label>
          <input id="email" type="email" [(ngModel)]="email" name="email" required
                 placeholder="you@example.com"
                 class="w-full border border-[#c1c8c2] rounded-lg px-4 py-3 text-sm text-[#191c1d]
                        focus:outline-none focus:ring-2 focus:ring-[#012d1d] transition-shadow" />
        </div>
        <div class="flex flex-col gap-1.5">
          <div class="flex justify-between items-center">
            <label for="password" class="text-xs font-bold text-[#012d1d] uppercase tracking-wide">Password</label>
            <a routerLink="/auth/forgot-password" class="text-xs text-[#0e6c4a] hover:underline">Forgot password?</a>
          </div>
          <div class="relative">
            <input id="password" [type]="showPassword ? 'text' : 'password'"
                   [(ngModel)]="password" name="password" required
                   placeholder="••••••••"
                   class="w-full border border-[#c1c8c2] rounded-lg px-4 py-3 pr-11 text-sm text-[#191c1d]
                          focus:outline-none focus:ring-2 focus:ring-[#012d1d] transition-shadow" />
            <button type="button" (click)="showPassword = !showPassword"
                    class="absolute right-3 top-1/2 -translate-y-1/2 text-[#717973] hover:text-[#012d1d]">
              <span class="material-symbols-outlined text-[20px]">{{ showPassword ? 'visibility_off' : 'visibility' }}</span>
            </button>
          </div>
        </div>

        <button type="submit" [disabled]="loading()"
                class="w-full bg-[#012d1d] text-white py-3 rounded-lg font-bold text-sm uppercase
                       hover:bg-[#1b4332] disabled:opacity-60 disabled:cursor-not-allowed transition-colors soft-shadow mt-2">
          @if (loading()) { Signing in... } @else { Sign In }
        </button>
      </form>

      <p class="text-center text-sm text-[#414844] mt-6">
        Don't have an account?
        <a routerLink="/auth/register" class="text-[#012d1d] font-bold hover:underline ml-1">Create one</a>
      </p>
    </div>
  `,
})
export class LoginComponent implements OnInit {
  private readonly meta = inject(MetaService);
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  protected email = '';
  protected password = '';
  protected showPassword = false;
  protected readonly loading = signal(false);
  protected readonly error = signal('');

  ngOnInit(): void {
    this.meta.set({ title: 'Login', description: 'Sign in to your Ayurveda account.' });
  }

  protected login(): void {
    if (!this.email || !this.password) return;
    this.loading.set(true);
    this.error.set('');
    this.auth.login(this.email, this.password).subscribe({
      next: (res) => {
        if (res.user.role === 'admin') {
          this.router.navigate(['/admin']);
        } else {
          this.router.navigate(['/account']);
        }
      },
      error: err => {
        this.error.set(err.error?.message ?? 'Login failed. Please try again.');
        this.loading.set(false);
      },
    });
  }
}
