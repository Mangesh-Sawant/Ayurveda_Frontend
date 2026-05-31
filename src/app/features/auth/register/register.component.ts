import { Component, OnInit, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { MetaService } from '../../../core/services/meta.service';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule, RouterLink],
  template: `
    <div class="bg-white rounded-xl shadow-sm border border-[#c1c8c2]/50 p-8 w-full max-w-sm animate-fade-in-up">
      <h1 class="text-headline-md text-[#012d1d] mb-2 text-center">Create Account</h1>
      <p class="text-sm text-[#414844] text-center mb-8">Join the Ayurveda community</p>

      @if (error()) {
        <div class="bg-[#ffdad6] border border-[#ba1a1a]/30 text-[#93000a] rounded-lg px-4 py-3 text-sm mb-6 flex items-center gap-2">
          <span class="material-symbols-outlined text-[18px]">error</span>
          {{ error() }}
        </div>
      }

      <form (ngSubmit)="register()" class="flex flex-col gap-5">
        <div class="flex flex-col gap-1.5">
          <label for="name" class="text-xs font-bold text-[#012d1d] uppercase tracking-wide">Full Name</label>
          <input id="name" type="text" [(ngModel)]="name" name="name" required
                 placeholder="Your full name"
                 class="w-full border border-[#c1c8c2] rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#012d1d]" />
        </div>
        <div class="flex flex-col gap-1.5">
          <label for="email" class="text-xs font-bold text-[#012d1d] uppercase tracking-wide">Email</label>
          <input id="email" type="email" [(ngModel)]="email" name="email" required
                 placeholder="you@example.com"
                 class="w-full border border-[#c1c8c2] rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#012d1d]" />
        </div>
        <div class="flex flex-col gap-1.5">
          <label for="password" class="text-xs font-bold text-[#012d1d] uppercase tracking-wide">Password</label>
          <div class="relative">
            <input id="password" [type]="showPassword ? 'text' : 'password'"
                   [(ngModel)]="password" name="password" required minlength="6"
                   placeholder="At least 6 characters"
                   class="w-full border border-[#c1c8c2] rounded-lg px-4 py-3 pr-11 text-sm focus:outline-none focus:ring-2 focus:ring-[#012d1d]" />
            <button type="button" (click)="showPassword = !showPassword"
                    class="absolute right-3 top-1/2 -translate-y-1/2 text-[#717973]">
              <span class="material-symbols-outlined text-[20px]">{{ showPassword ? 'visibility_off' : 'visibility' }}</span>
            </button>
          </div>
        </div>

        <button type="submit" [disabled]="loading()"
                class="w-full bg-[#012d1d] text-white py-3 rounded-lg font-bold text-sm uppercase
                       hover:bg-[#1b4332] disabled:opacity-60 disabled:cursor-not-allowed transition-colors soft-shadow mt-2">
          @if (loading()) { Creating... } @else { Create Account }
        </button>
      </form>

      <p class="text-center text-sm text-[#414844] mt-6">
        Already have an account?
        <a routerLink="/auth/login" class="text-[#012d1d] font-bold hover:underline ml-1">Sign in</a>
      </p>
    </div>
  `,
})
export class RegisterComponent implements OnInit {
  private readonly meta = inject(MetaService);
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  protected name = '';
  protected email = '';
  protected password = '';
  protected showPassword = false;
  protected readonly loading = signal(false);
  protected readonly error = signal('');

  ngOnInit(): void {
    this.meta.set({ title: 'Create Account', description: 'Join the Ayurveda community today.' });
  }

  protected register(): void {
    if (!this.name || !this.email || !this.password) return;
    this.loading.set(true);
    this.error.set('');
    this.auth.register(this.name, this.email, this.password).subscribe({
      next: () => this.router.navigate(['/']),
      error: err => {
        this.error.set(err.error?.message ?? 'Registration failed. Please try again.');
        this.loading.set(false);
      },
    });
  }
}
