import { Injectable, signal, computed, inject } from '@angular/core';
import { Observable, tap, switchMap, map } from 'rxjs';
import { ApiService } from './api.service';

export interface CartItem {
  _id: string;
  product: {
    _id: string;
    title: string;
    price: number;
    images: string[];
  };
  quantity: number;
  price: number;
}

export interface Cart {
  _id: string;
  items: CartItem[];
  totalAmount: number;
  totalItems: number;
}

@Injectable({ providedIn: 'root' })
export class CartService {
  private readonly api = inject(ApiService);

  private readonly _cart = signal<Cart | null>(null);
  readonly cart = this._cart.asReadonly();
  readonly itemCount = computed(() => this._cart()?.totalItems ?? 0);
  readonly total = computed(() => this._cart()?.totalAmount ?? 0);

  getCart(): Observable<Cart> {
    return this.api.get<any>('/cart').pipe(
      map(response => {
        if (!response) return null as unknown as Cart;
        
        let totalAmount = 0;
        let totalItems = 0;
        
        const items: CartItem[] = (response.items || []).map((item: any) => {
          const product = item.productId || item.product; // Handle both cases just in case
          const itemPrice = product?.price || 0;
          
          totalItems += item.quantity;
          totalAmount += itemPrice * item.quantity;
          
          return {
            _id: item._id || product?._id,
            product: {
              _id: product?._id,
              title: product?.title,
              price: itemPrice,
              images: product?.images || []
            },
            quantity: item.quantity,
            price: itemPrice
          };
        });
        
        return {
          _id: response._id,
          items,
          totalAmount,
          totalItems
        };
      }),
      tap(cart => this._cart.set(cart))
    );
  }

  addToCart(productId: string, quantity = 1): Observable<Cart> {
    return this.api.post<any>('/cart/add', { productId, quantity }).pipe(
      switchMap(() => this.getCart())
    );
  }

  updateQuantity(productId: string, quantity: number): Observable<Cart> {
    return this.api.put<any>(`/cart/${productId}`, { quantity }).pipe(
      switchMap(() => this.getCart())
    );
  }

  removeFromCart(productId: string): Observable<Cart> {
    return this.api.delete<any>(`/cart/${productId}`).pipe(
      switchMap(() => this.getCart())
    );
  }

  clearCart(): void {
    this._cart.set(null);
  }
}
