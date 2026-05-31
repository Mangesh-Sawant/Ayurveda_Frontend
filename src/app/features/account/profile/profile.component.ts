import { Component, OnInit, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { MetaService } from '../../../core/services/meta.service';
import { AuthService, User } from '../../../core/services/auth.service';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [FormsModule, RouterLink],
  template: `
    <div class="container-max py-12">
      <h1 class="text-headline-lg text-[#012d1d] mb-8">My Profile</h1>
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <!-- Avatar + Quick Info -->
        <div class="lg:col-span-1">
          <div class="bg-white rounded-xl border border-[#c1c8c2]/50 p-6 text-center">
            <div class="w-20 h-20 rounded-full bg-[#1b4332] flex items-center justify-center mx-auto mb-4">
              <span class="text-white text-2xl font-bold">{{ initials() }}</span>
            </div>
            <h2 class="font-semibold text-[#012d1d] text-lg">{{ auth.currentUser()?.name }}</h2>
            <p class="text-sm text-[#414844]">{{ auth.currentUser()?.email }}</p>
            <div class="inline-block mt-3 px-3 py-1 bg-[#a0f4c8] text-[#002113] text-xs font-bold uppercase rounded-full">
              {{ auth.currentUser()?.role }}
            </div>
            <div class="mt-6 flex flex-col gap-3">
              <a routerLink="/account/orders" class="flex items-center justify-center gap-2 w-full px-4 py-2 text-sm font-semibold text-[#012d1d] hover:bg-[#edeeef] border border-[#c1c8c2] rounded-lg transition-colors">
                <span class="material-symbols-outlined text-[20px]">local_shipping</span>
                Track My Orders
              </a>
            </div>
            <div class="mt-4 border-t border-[#c1c8c2]/30 pt-4">
              <button (click)="auth.logout()" class="flex items-center justify-center gap-2 w-full px-4 py-2 text-sm font-semibold text-[#ba1a1a] hover:bg-[#ffedec] rounded-lg transition-colors">
                <span class="material-symbols-outlined text-[20px]">logout</span>
                Log Out
              </button>
            </div>
          </div>
        </div>

        <!-- Edit Form -->
        <div class="lg:col-span-2 bg-white rounded-xl border border-[#c1c8c2]/50 p-6">
          <h2 class="font-semibold text-[#012d1d] text-lg mb-6">Account Details</h2>
          @if (success()) {
            <div class="bg-[#a0f4c8] border border-[#0e6c4a]/30 text-[#002113] rounded-lg px-4 py-3 text-sm mb-4 flex items-center gap-2">
              <span class="material-symbols-outlined text-[18px]">check_circle</span>
              Profile updated successfully!
            </div>
          }
          <form (ngSubmit)="save()" class="flex flex-col gap-5">
            <div class="flex flex-col gap-1.5">
              <label class="text-xs font-bold text-[#012d1d] uppercase tracking-wide">Full Name</label>
              <input type="text" [(ngModel)]="name" name="name"
                     class="border border-[#c1c8c2] rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#012d1d]" />
            </div>
            <div class="flex flex-col gap-1.5">
              <label class="text-xs font-bold text-[#012d1d] uppercase tracking-wide">Email</label>
              <input type="email" [(ngModel)]="email" name="email"
                     class="border border-[#c1c8c2] rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#012d1d]" />
            </div>
            <button type="submit"
                    class="self-start bg-[#012d1d] text-white px-8 py-3 rounded-lg font-bold text-sm uppercase hover:bg-[#1b4332] transition-colors">
              Save Changes
            </button>
          </form>
        </div>
      </div>
    </div>
  `,
})
export class ProfileComponent implements OnInit {
  private readonly meta = inject(MetaService);
  protected readonly auth = inject(AuthService);
  protected readonly success = signal(false);

  protected name = '';
  protected email = '';

  protected initials(): string {
    const n = this.auth.currentUser()?.name ?? '';
    return n.split(' ').map(w => w[0]).join('').substring(0, 2).toUpperCase();
  }

  ngOnInit(): void {
    this.meta.set({ title: 'My Profile', description: 'Manage your Ayurveda account details.' });
    this.name = this.auth.currentUser()?.name ?? '';
    this.email = this.auth.currentUser()?.email ?? '';
  }

  protected save(): void {
    // Update API call would go here
    this.success.set(true);
    setTimeout(() => this.success.set(false), 3000);
  }
}
