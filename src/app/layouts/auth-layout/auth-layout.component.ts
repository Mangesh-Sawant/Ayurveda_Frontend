import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-auth-layout',
  standalone: true,
  imports: [RouterOutlet],
  template: `
    <div class="min-h-screen bg-[#f3f4f5] flex flex-col items-center justify-center p-4">
      <!-- Logo -->
      <a href="/" class="mb-8 text-2xl font-bold text-[#012d1d]" style="font-family:'Noto Serif',Georgia,serif">
        Ayurveda
      </a>
      <router-outlet />
    </div>
  `,
})
export class AuthLayoutComponent {}
