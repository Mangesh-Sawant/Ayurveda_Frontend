import { Component, OnInit, inject, signal } from '@angular/core';
import { MetaService } from '../../../core/services/meta.service';
import { OrderService, Order } from '../../../core/services/order.service';
import { BadgeComponent } from '../../../shared/components/badge/badge.component';
import { SpinnerComponent } from '../../../shared/components/spinner/spinner.component';
import { BadgeVariant } from '../../../shared/components/badge/badge.component';
import { DatePipe, DecimalPipe, SlicePipe } from '@angular/common';

@Component({
  selector: 'app-account-orders',
  standalone: true,
  imports: [BadgeComponent, SpinnerComponent, DatePipe, DecimalPipe, SlicePipe],
  template: `
    <div class="container-max py-12">
      <h1 class="text-headline-lg text-[#012d1d] mb-8">My Orders</h1>
      @if (loading()) {
        <app-spinner />
      } @else if (orders().length === 0) {
        <div class="text-center py-24 flex flex-col items-center">
          <div class="w-24 h-24 bg-[#edeeef] rounded-full flex items-center justify-center mb-6">
            <span class="material-symbols-outlined text-5xl text-[#717973]">inventory_2</span>
          </div>
          <p class="font-bold text-xl text-[#012d1d]" style="font-family:'Noto Serif',Georgia,serif">No orders yet</p>
          <p class="text-[#414844] mt-2 mb-8">Your order history will appear here once you make a purchase.</p>
          <a routerLink="/products" class="bg-[#012d1d] text-white px-8 py-3 rounded text-sm font-bold uppercase hover:bg-[#1b4332] transition-colors">
            Start Shopping
          </a>
        </div>
      } @else {
        <div class="space-y-4">
          @for (order of orders(); track order._id) {
            <div class="bg-white rounded-xl border border-[#c1c8c2]/50 p-6">
              <div class="flex items-center justify-between mb-4">
                <div>
                  <p class="text-xs text-[#717973] font-semibold uppercase tracking-wider">Order ID</p>
                  <p class="text-sm font-bold text-[#012d1d]">{{ order._id | slice:0:16 }}…</p>
                </div>
                <app-badge [variant]="statusVariant(order.status)">{{ order.status }}</app-badge>
              </div>
              <div class="flex items-center justify-between text-sm text-[#414844]">
                <span>{{ order.items.length }} item(s)</span>
                <span class="font-bold text-[#012d1d]">₹{{ order.totalAmount | number:'1.0-0' }}</span>
                <span class="text-xs">{{ order.createdAt | date:'mediumDate' }}</span>
              </div>
            </div>
          }
        </div>
      }
    </div>
  `,
})
export class AccountOrdersComponent implements OnInit {
  private readonly meta = inject(MetaService);
  private readonly orderService = inject(OrderService);
  protected readonly orders = signal<Order[]>([]);
  protected readonly loading = signal(true);

  ngOnInit(): void {
    this.meta.set({ title: 'My Orders', description: 'Your Ayurveda order history.' });
    this.orderService.getMyOrders().subscribe({
      next: o => { this.orders.set(o); this.loading.set(false); },
      error: () => this.loading.set(false),
    });
  }

  protected statusVariant(status: string): BadgeVariant {
    const map: Record<string, BadgeVariant> = {
      pending: 'warning', processing: 'info', shipped: 'info',
      delivered: 'success', cancelled: 'error',
    };
    return map[status] ?? 'neutral';
  }
}
