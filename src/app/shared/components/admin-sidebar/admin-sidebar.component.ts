import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

interface NavItem {
  icon: string;
  label: string;
  route: string;
}

@Component({
  selector: 'app-admin-sidebar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  template: `
    <aside class="w-64 h-full bg-[#012d1d] text-white flex flex-col shrink-0">
      <!-- Logo -->
      <div class="p-6 border-b border-[#1b4332]">
        <a routerLink="/" class="text-xl font-bold" style="font-family:'Noto Serif',Georgia,serif">Ayurveda</a>
        <p class="text-xs text-[#86af99] mt-1">Admin Console</p>
      </div>

      <!-- Nav -->
      <nav class="flex-1 p-4 flex flex-col gap-1">
        @for (item of navItems; track item.route) {
          <a [routerLink]="item.route"
             routerLinkActive="bg-[#1b4332] text-white"
             [routerLinkActiveOptions]="{exact: item.route === '/admin'}"
             class="flex items-center gap-3 px-4 py-3 rounded-lg text-[#86af99]
                    hover:bg-[#1b4332] hover:text-white transition-colors text-sm font-semibold">
            <span class="material-symbols-outlined text-[20px]">{{ item.icon }}</span>
            {{ item.label }}
          </a>
        }
      </nav>

      <!-- Footer -->
      <div class="p-4 border-t border-[#1b4332]">
        <div class="flex items-center gap-3 mb-3">
          <div class="w-8 h-8 rounded-full bg-[#1b4332] flex items-center justify-center">
            <span class="material-symbols-outlined text-[16px] text-[#86af99]">person</span>
          </div>
          <div>
            <p class="text-xs font-semibold text-white">{{ auth.currentUser()?.name }}</p>
            <p class="text-[10px] text-[#86af99]">Administrator</p>
          </div>
        </div>
        <a routerLink="/" class="flex items-center gap-2 text-xs text-[#86af99] hover:text-white transition-colors">
          <span class="material-symbols-outlined text-[16px]">arrow_back</span>
          Back to Store
        </a>
        <button (click)="auth.logout()"
                class="flex items-center gap-2 text-xs text-[#ff807c] hover:text-white transition-colors mt-2">
          <span class="material-symbols-outlined text-[16px]">logout</span>
          Logout
        </button>
      </div>
    </aside>
  `,
})
export class AdminSidebarComponent {
  protected readonly auth = inject(AuthService);

  protected readonly navItems: NavItem[] = [
    { icon: 'dashboard',     label: 'Dashboard',   route: '/admin' },
    { icon: 'inventory_2',   label: 'Products',    route: '/admin/products' },
    { icon: 'receipt_long',  label: 'Orders',      route: '/admin/orders' },
    { icon: 'group',         label: 'Users',       route: '/admin/users' },
    { icon: 'mark_email_read', label: 'Messages',  route: '/admin/messages' },
    { icon: 'campaign',      label: 'Marketing',   route: '/admin/marketing' },
    { icon: 'settings',      label: 'Settings',    route: '/admin/settings' },
  ];
}
