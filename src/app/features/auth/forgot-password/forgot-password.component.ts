import { Component, OnInit, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { MetaService } from '../../../core/services/meta.service';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-forgot-password',
  standalone: true,
  imports: [FormsModule, RouterLink],
  template: `
    <div class="bg-white rounded-xl shadow-sm border border-[#c1c8c2]/50 p-8 w-full max-w-sm animate-fade-in-up">
      @if (!sent()) {
        <h1 class="text-headline-md text-[#012d1d] mb-2 text-center">Forgot Password?</h1>
        <p class="text-sm text-[#414844] text-center mb-8">Enter your email and we'll send you a reset link.</p>

        <form (ngSubmit)="submit()" class="flex flex-col gap-5">
          <div class="flex flex-col gap-1.5">
            <label for="email" class="text-xs font-bold text-[#012d1d] uppercase tracking-wide">Email Address</label>
            <input id="email" type="email" [(ngModel)]="email" name="email" required
                   placeholder="you@example.com"
                   class="w-full border border-[#c1c8c2] rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#012d1d]" />
          </div>
          <button type="submit" [disabled]="loading()"
                  class="w-full bg-[#012d1d] text-white py-3 rounded-lg font-bold text-sm uppercase
                         hover:bg-[#1b4332] disabled:opacity-60 transition-colors soft-shadow">
            @if (loading()) { Sending... } @else { Send Reset Link }
          </button>
        </form>
      } @else {
        <div class="text-center">
          <span class="material-symbols-outlined text-5xl text-[#0e6c4a] block mb-4">mark_email_read</span>
          <h2 class="text-xl font-semibold text-[#012d1d] mb-2">Check your inbox</h2>
          <p class="text-sm text-[#414844]">We've sent a password reset link to <strong>{{ email }}</strong></p>
        </div>
      }

      <p class="text-center text-sm text-[#414844] mt-6">
        <a routerLink="/auth/login" class="text-[#012d1d] font-bold hover:underline flex items-center justify-center gap-1">
          <span class="material-symbols-outlined text-[16px]">arrow_back</span> Back to Login
        </a>
      </p>
    </div>
  `,
})
export class ForgotPasswordComponent implements OnInit {
  private readonly meta = inject(MetaService);
  private readonly auth = inject(AuthService);

  protected email = '';
  protected readonly loading = signal(false);
  protected readonly sent = signal(false);

  ngOnInit(): void {
    this.meta.set({ title: 'Forgot Password', description: 'Reset your Ayurveda account password.' });
  }

  protected submit(): void {
    if (!this.email) return;
    this.loading.set(true);
    this.auth.forgotPassword(this.email).subscribe({
      next: () => { this.sent.set(true); this.loading.set(false); },
      error: () => { this.sent.set(true); this.loading.set(false); },
    });
  }
}
