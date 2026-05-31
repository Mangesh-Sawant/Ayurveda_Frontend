import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterLink, Router } from '@angular/router';
import { DecimalPipe } from '@angular/common';
import { MetaService } from '../../core/services/meta.service';
import { CartService, CartItem } from '../../core/services/cart.service';
import { OrderService } from '../../core/services/order.service';
import { SpinnerComponent } from '../../shared/components/spinner/spinner.component';

type CheckoutState = 'idle' | 'processing' | 'success';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [RouterLink, DecimalPipe, SpinnerComponent],
  template: `
    <div class="container-max py-12">
      
      @if (checkoutState() === 'processing') {
        <div class="flex flex-col items-center justify-center py-32 text-center">
          <app-spinner class="block mb-6 scale-150 transform-gpu" />
          <h2 class="text-2xl font-bold text-[#012d1d] mb-2" style="font-family:'Noto Serif',Georgia,serif">
            Processing Secure Payment
          </h2>
          <p class="text-[#414844]">Please do not close this window or refresh the page.</p>
        </div>
      } @else if (checkoutState() === 'success') {
        <div class="flex flex-col items-center justify-center py-24 text-center">
          <div class="w-24 h-24 bg-[#0e6c4a] rounded-full flex items-center justify-center mb-6 shadow-lg shadow-[#0e6c4a]/30">
            <span class="material-symbols-outlined text-white text-5xl">check</span>
          </div>
          <h1 class="text-3xl font-bold text-[#012d1d] mb-4" style="font-family:'Noto Serif',Georgia,serif">
            Order Placed Successfully!
          </h1>
          <p class="text-[#414844] mb-8 max-w-md">
            Thank you for choosing Ayurveda. We have received your order and are currently processing it for shipment.
          </p>
          <div class="flex gap-4">
            <a routerLink="/products" class="bg-[#edeeef] text-[#012d1d] px-8 py-3 rounded font-bold text-sm uppercase hover:bg-[#c1c8c2] transition-colors">
              Continue Shopping
            </a>
            <a routerLink="/account/orders" class="bg-[#012d1d] text-white px-8 py-3 rounded font-bold text-sm uppercase hover:bg-[#1b4332] transition-colors shadow-md">
              View My Orders
            </a>
          </div>
        </div>
      } @else {
        <h1 class="text-headline-lg text-[#012d1d] mb-8">Your Shopping Cart</h1>

        @if (loading()) {
          <app-spinner />
        } @else if (items().length === 0) {
          <div class="text-center py-24">
            <span class="material-symbols-outlined text-7xl text-[#c1c8c2] block mb-4">shopping_bag</span>
            <h2 class="text-xl font-semibold text-[#012d1d] mb-2">Your cart is empty</h2>
            <p class="text-[#414844] mb-8">Discover our premium Ayurvedic products</p>
            <a routerLink="/products"
               class="inline-block bg-[#012d1d] text-white px-8 py-3 rounded text-sm font-bold uppercase hover:bg-[#1b4332] transition-colors">
              Continue Shopping
            </a>
          </div>
        } @else {
          <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <!-- Items -->
            <div class="lg:col-span-2 space-y-4">
              @for (item of items(); track item._id) {
                <div class="bg-white rounded-xl border border-[#c1c8c2]/50 p-5 flex gap-4">
                  <div class="w-24 h-24 rounded-lg overflow-hidden bg-[#edeeef] shrink-0">
                    @if (item?.product?.images?.[0]) {
                      <img [src]="item.product.images[0]" [alt]="item.product.title" class="w-full h-full object-cover" />
                    }
                  </div>
                  <div class="flex-1 flex flex-col gap-2">
                    <h3 class="font-semibold text-[#012d1d]" style="font-family:'Noto Serif',Georgia,serif">{{ item.product.title }}</h3>
                    <p class="text-sm font-bold text-[#012d1d]">₹{{ item.product.price | number:'1.0-0' }}</p>
                    <div class="flex items-center justify-between">
                      <div class="flex items-center border border-[#c1c8c2] rounded overflow-hidden">
                        <button (click)="updateQty(item, item.quantity - 1)"
                                class="w-8 h-8 flex items-center justify-center hover:bg-[#edeeef] transition-colors">
                          <span class="material-symbols-outlined text-[16px]">remove</span>
                        </button>
                        <span class="px-3 text-sm font-semibold">{{ item.quantity }}</span>
                        <button (click)="updateQty(item, item.quantity + 1)"
                                class="w-8 h-8 flex items-center justify-center hover:bg-[#edeeef] transition-colors">
                          <span class="material-symbols-outlined text-[16px]">add</span>
                        </button>
                      </div>
                      <button (click)="remove(item)"
                              class="text-[#ba1a1a] hover:opacity-70 transition-opacity p-1">
                        <span class="material-symbols-outlined text-[20px]">delete_outline</span>
                      </button>
                    </div>
                  </div>
                  <div class="text-right shrink-0">
                    <p class="font-bold text-[#012d1d]">₹{{ item.price | number:'1.0-0' }}</p>
                  </div>
                </div>
              }
            </div>

            <!-- Summary -->
            <div class="lg:col-span-1">
              <div class="bg-white rounded-xl border border-[#c1c8c2]/50 p-6 sticky top-24">
                <h2 class="text-lg font-semibold text-[#012d1d] mb-6" style="font-family:'Noto Serif',Georgia,serif">Order Summary</h2>
                <div class="space-y-3 mb-6">
                  <div class="flex justify-between text-sm text-[#414844]">
                    <span>Subtotal ({{ cart()?.totalItems }} items)</span>
                    <span>₹{{ cart()?.totalAmount | number:'1.0-0' }}</span>
                  </div>
                  <div class="flex justify-between text-sm text-[#414844]">
                    <span>Shipping</span>
                    <span class="text-[#0e6c4a] font-semibold">FREE</span>
                  </div>
                </div>
                <div class="flex justify-between font-bold text-[#012d1d] border-t border-[#c1c8c2]/30 pt-4 mb-6">
                  <span>Total</span>
                  <span>₹{{ cart()?.totalAmount | number:'1.0-0' }}</span>
                </div>
                <button (click)="onCheckout()"
                        class="w-full bg-[#012d1d] text-white py-3 rounded font-bold text-sm uppercase hover:bg-[#1b4332] transition-colors shadow-md">
                  Proceed to Checkout
                </button>
                <a routerLink="/products" class="block text-center text-sm text-[#012d1d] font-semibold mt-4 hover:underline">
                  Continue Shopping
                </a>
              </div>
            </div>
          </div>
        }
      }
    </div>
  `,
})
export class CartComponent implements OnInit {
  private readonly meta = inject(MetaService);
  protected readonly cartService = inject(CartService);
  protected readonly orderService = inject(OrderService);
  protected readonly router = inject(Router);

  protected readonly loading = signal(true);
  protected readonly checkoutState = signal<CheckoutState>('idle');

  protected readonly cart = this.cartService.cart;
  protected readonly items = () => this.cart()?.items ?? [];

  ngOnInit(): void {
    this.meta.set({ title: 'Your Cart', description: 'Review your selected Ayurvedic products.' });
    this.cartService.getCart().subscribe({ next: () => this.loading.set(false), error: () => this.loading.set(false) });
  }

  protected updateQty(item: CartItem, qty: number): void {
    if (qty < 1) { this.remove(item); return; }
    this.cartService.updateQuantity(item.product._id, qty).subscribe();
  }

  protected remove(item: CartItem): void {
    this.cartService.removeFromCart(item.product._id).subscribe();
  }

  protected onCheckout(): void {
    if (this.checkoutState() !== 'idle' || this.items().length === 0) return;

    // Switch to processing view
    this.checkoutState.set('processing');
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Simulate payment delay
    setTimeout(() => {
      this.orderService.placeOrder({ items: [] }).subscribe({
        next: () => {
          // Success! Clear the local cart state via a fresh fetch and show success screen
          this.cartService.getCart().subscribe();
          this.checkoutState.set('success');
        },
        error: (err) => {
          console.error('Failed to place order:', err);
          this.checkoutState.set('idle');
          alert('Failed to place order. Please try again.');
        }
      });
    }, 2000); // 2 second simulated payment delay
  }
}
