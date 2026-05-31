import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';

export interface OrderItem {
  product: string;
  title: string;
  price: number;
  quantity: number;
  image?: string;
}

export interface Order {
  _id: string;
  user: string;
  items: OrderItem[];
  totalAmount: number;
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  shippingAddress?: {
    street: string;
    city: string;
    state: string;
    pincode: string;
  };
  paymentMethod?: string;
  createdAt: string;
  updatedAt: string;
}

@Injectable({ providedIn: 'root' })
export class OrderService {
  private readonly api = inject(ApiService);

  placeOrder(body: { items: OrderItem[]; shippingAddress?: object; paymentMethod?: string }): Observable<Order> {
    return this.api.post<Order>('/orders', body);
  }

  getMyOrders(): Observable<Order[]> {
    return this.api.get<Order[]>('/orders');
  }

  getOrder(id: string): Observable<Order> {
    return this.api.get<Order>(`/orders/${id}`);
  }

  cancelOrder(id: string): Observable<Order> {
    return this.api.put<Order>(`/orders/${id}/cancel`, {});
  }

  // Admin
  getAllOrders(): Observable<Order[]> {
    return this.api.get<Order[]>('/admin/orders');
  }

  updateOrderStatus(id: string, status: string): Observable<Order> {
    return this.api.put<Order>(`/admin/orders/${id}/status`, { status });
  }
}
