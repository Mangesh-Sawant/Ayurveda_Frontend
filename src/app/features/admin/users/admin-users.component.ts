import { Component, OnInit, inject, signal } from '@angular/core';
import { MetaService } from '../../../core/services/meta.service';
import { ApiService } from '../../../core/services/api.service';
import { BadgeComponent } from '../../../shared/components/badge/badge.component';
import { SpinnerComponent } from '../../../shared/components/spinner/spinner.component';

interface AdminUser { _id: string; name: string; email: string; role: string; createdAt: string; }

@Component({
  selector: 'app-admin-users',
  standalone: true,
  imports: [BadgeComponent, SpinnerComponent],
  template: `
    <div class="p-8">
      <h1 class="text-headline-lg text-[#012d1d] mb-8">User Management</h1>
      @if (loading()) {
        <app-spinner />
      } @else {
        <div class="bg-white rounded-xl border border-[#c1c8c2]/50 overflow-hidden">
          <div class="px-6 py-4 border-b border-[#c1c8c2]/30 flex items-center justify-between">
            <p class="text-sm text-[#414844]">{{ users().length }} total users</p>
          </div>
          <table class="w-full text-sm">
            <thead class="bg-[#f3f4f5] border-b border-[#c1c8c2]/50">
              <tr>
                <th class="text-left px-6 py-4 text-xs font-bold text-[#012d1d] uppercase tracking-wider">User</th>
                <th class="text-left px-6 py-4 text-xs font-bold text-[#012d1d] uppercase tracking-wider hidden md:table-cell">Email</th>
                <th class="text-center px-6 py-4 text-xs font-bold text-[#012d1d] uppercase tracking-wider">Role</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-[#c1c8c2]/30">
              @for (user of users(); track user._id) {
                <tr class="hover:bg-[#f3f4f5] transition-colors">
                  <td class="px-6 py-4">
                    <div class="flex items-center gap-3">
                      <div class="w-8 h-8 rounded-full bg-[#1b4332] flex items-center justify-center text-white text-xs font-bold shrink-0">
                        {{ user.name[0]?.toUpperCase() }}
                      </div>
                      <span class="font-semibold text-[#012d1d]">{{ user.name }}</span>
                    </div>
                  </td>
                  <td class="px-6 py-4 text-[#414844] hidden md:table-cell">{{ user.email }}</td>
                  <td class="px-6 py-4 text-center">
                    <app-badge [variant]="user.role === 'admin' ? 'warning' : 'neutral'">{{ user.role }}</app-badge>
                  </td>
                </tr>
              }
            </tbody>
          </table>
        </div>
      }
    </div>
  `,
})
export class AdminUsersComponent implements OnInit {
  private readonly meta = inject(MetaService);
  private readonly api = inject(ApiService);
  protected readonly users = signal<AdminUser[]>([]);
  protected readonly loading = signal(true);

  ngOnInit(): void {
    this.meta.set({ title: 'Users | Admin' });
    this.api.get<AdminUser[]>('/admin/users').subscribe({
      next: u => { this.users.set(u); this.loading.set(false); },
      error: () => this.loading.set(false),
    });
  }
}
