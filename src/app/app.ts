import { Component, effect, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AuthService } from './core/services/auth.service';
import { CartService } from './core/services/cart.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  template: `<router-outlet />`,
  styles: [],
})
export class App {
  auth = inject(AuthService);
  cart = inject(CartService);

  constructor() {
    effect(() => {
      if (this.auth.isLoggedIn()) {
        this.cart.getCart().subscribe();
      } else {
        this.cart.clearCart();
      }
    });
  }
}
