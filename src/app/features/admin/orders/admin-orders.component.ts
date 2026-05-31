import { Component, OnInit, inject, signal } from '@angular/core';
import { MetaService } from '../../../core/services/meta.service';
import { OrderService, Order } from '../../../core/services/order.service';
import { BadgeComponent, BadgeVariant } from '../../../shared/components/badge/badge.component';
import { SpinnerComponent } from '../../../shared/components/spinner/spinner.component';
import { DatePipe, DecimalPipe, SlicePipe } from '@angular/common';

@Component({
  selector: 'app-admin-orders',
  standalone: true,
  imports: [BadgeComponent, SpinnerComponent, DatePipe, DecimalPipe, SlicePipe],
  template: `
    <div class="p-8">
      <h1 class="text-headline-lg text-[#012d1d] mb-8">All Orders</h1>
      @if (loading()) {
        <app-spinner />
      } @else {
        <div class="bg-white rounded-xl border border-[#c1c8c2]/50 overflow-hidden">
          <table class="w-full text-sm">
            <thead class="bg-[#f3f4f5] border-b border-[#c1c8c2]/50">
              <tr>
                <th class="text-left px-6 py-4 text-xs font-bold text-[#012d1d] uppercase tracking-wider">Order ID</th>
                <th class="text-left px-6 py-4 text-xs font-bold text-[#012d1d] uppercase tracking-wider hidden md:table-cell">Date</th>
                <th class="text-right px-6 py-4 text-xs font-bold text-[#012d1d] uppercase tracking-wider">Amount</th>
                <th class="text-center px-6 py-4 text-xs font-bold text-[#012d1d] uppercase tracking-wider">Status</th>
                <th class="text-right px-6 py-4 text-xs font-bold text-[#012d1d] uppercase tracking-wider">Update</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-[#c1c8c2]/30">
              @for (order of orders(); track order._id) {
                <tr class="hover:bg-[#f3f4f5] transition-colors">
                  <td class="px-6 py-4 font-mono text-[#012d1d] text-xs">{{ order._id | slice:0:12 }}…</td>
                  <td class="px-6 py-4 text-[#414844] hidden md:table-cell">{{ order.createdAt | date:'mediumDate' }}</td>
                  <td class="px-6 py-4 text-right font-semibold text-[#012d1d]">₹{{ order.totalAmount | number:'1.0-0' }}</td>
                  <td class="px-6 py-4 text-center">
                    <app-badge [variant]="statusVariant(order.status)">{{ order.status }}</app-badge>
                  </td>
                  <td class="px-6 py-4 text-right">
                    <select [value]="order.status"
                            (change)="updateStatus(order, $any($event.target).value)"
                            class="text-xs border border-[#c1c8c2] rounded px-2 py-1 bg-white focus:outline-none focus:ring-1 focus:ring-[#012d1d]">
                      <option value="pending">Pending</option>
                      <option value="processing">Processing</option>
                      <option value="shipped">Shipped</option>
                      <option value="delivered">Delivered</option>
                      <option value="cancelled">Cancelled</option>
                    </select>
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
export class AdminOrdersComponent implements OnInit {
  private readonly meta = inject(MetaService);
  private readonly orderService = inject(OrderService);
  protected readonly orders = signal<Order[]>([]);
  protected readonly loading = signal(true);

  ngOnInit(): void {
    this.meta.set({ title: 'Orders | Admin' });
    this.orderService.getAllOrders().subscribe({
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

  protected updateStatus(order: Order, status: string): void {
    this.orderService.updateOrderStatus(order._id, status).subscribe(updated => {
      this.orders.update(list => list.map(o => o._id === updated._id ? updated : o));
    });
  }
}
