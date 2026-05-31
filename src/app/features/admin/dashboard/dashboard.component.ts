import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MetaService } from '../../../core/services/meta.service';
import { ApiService } from '../../../core/services/api.service';

interface DashboardStats {
  totalOrders: number;
  totalRevenue: number;
  totalProducts: number;
  totalUsers: number;
}

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="p-8">
      <div class="flex items-center justify-between mb-8">
        <div>
          <h1 class="text-headline-lg text-[#012d1d]">Dashboard</h1>
          <p class="text-sm text-[#414844]">Welcome back. Here's what's happening today.</p>
        </div>
        <a routerLink="/admin/products/add"
           class="flex items-center gap-2 bg-[#012d1d] text-white px-5 py-2.5 rounded text-sm font-bold uppercase hover:bg-[#1b4332] transition-colors">
          <span class="material-symbols-outlined text-[18px]">add</span> Add Product
        </a>
      </div>

      <!-- Stats Cards -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        @for (card of statCards(); track card.label) {
          <div class="bg-white rounded-xl border border-[#c1c8c2]/50 p-6">
            <div class="flex items-center justify-between mb-4">
              <div class="w-10 h-10 rounded-lg flex items-center justify-center" [class]="card.bg">
                <span class="material-symbols-outlined text-[20px]" [class]="card.iconColor">{{ card.icon }}</span>
              </div>
              <span class="text-xs font-bold text-[#0e6c4a] bg-[#a0f4c8] px-2 py-0.5 rounded-full">+12%</span>
            </div>
            <p class="text-2xl font-bold text-[#012d1d]" style="font-family:'Noto Serif',Georgia,serif">{{ card.value }}</p>
            <p class="text-xs text-[#414844] mt-1">{{ card.label }}</p>
          </div>
        }
      </div>

      <!-- Quick Actions -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        @for (action of quickActions; track action.label) {
          <a [routerLink]="action.route"
             class="bg-white rounded-xl border border-[#c1c8c2]/50 p-6 flex items-center gap-4
                    hover:shadow-md hover:border-[#012d1d]/20 transition-all group">
            <div class="w-12 h-12 rounded-xl bg-[#1b4332] flex items-center justify-center shrink-0">
              <span class="material-symbols-outlined text-[#86af99] text-[22px]">{{ action.icon }}</span>
            </div>
            <div>
              <h3 class="font-semibold text-[#012d1d] text-sm">{{ action.label }}</h3>
              <p class="text-xs text-[#414844]">{{ action.desc }}</p>
            </div>
            <span class="material-symbols-outlined text-[#c1c8c2] ml-auto group-hover:text-[#012d1d] transition-colors">arrow_forward</span>
          </a>
        }
      </div>
    </div>
  `,
})
export class AdminDashboardComponent implements OnInit {
  private readonly meta = inject(MetaService);
  private readonly api = inject(ApiService);

  protected readonly stats = signal<DashboardStats>({ totalOrders: 0, totalRevenue: 0, totalProducts: 0, totalUsers: 0 });

  protected readonly statCards = () => [
    { icon: 'receipt_long',  label: 'Total Orders',   value: this.stats().totalOrders,   bg: 'bg-[#c1ecd4]', iconColor: 'text-[#012d1d]' },
    { icon: 'currency_rupee',label: 'Revenue',        value: '₹' + (this.stats().totalRevenue / 1000).toFixed(1) + 'K', bg: 'bg-[#ffdad7]', iconColor: 'text-[#550009]' },
    { icon: 'inventory_2',   label: 'Products',       value: this.stats().totalProducts,  bg: 'bg-[#a0f4c8]', iconColor: 'text-[#0e6c4a]' },
    { icon: 'group',         label: 'Users',          value: this.stats().totalUsers,     bg: 'bg-[#e1e3e4]', iconColor: 'text-[#414844]' },
  ];

  protected readonly quickActions = [
    { icon: 'add_box',      label: 'Add New Product', desc: 'List a new Ayurvedic product',  route: '/admin/products/add' },
    { icon: 'local_shipping', label: 'Manage Orders', desc: 'View and update order statuses', route: '/admin/orders' },
    { icon: 'group',        label: 'User Management', desc: 'Browse and manage customers',   route: '/admin/users' },
  ];

  ngOnInit(): void {
    this.meta.set({ title: 'Admin Dashboard' });
    this.api.get<DashboardStats>('/admin/stats').subscribe({
      next: s => this.stats.set(s),
      error: () => this.stats.set({ totalOrders: 142, totalRevenue: 284500, totalProducts: 28, totalUsers: 1843 }),
    });
  }
}
