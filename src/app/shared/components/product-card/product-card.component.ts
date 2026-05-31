import { Component, Input, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DecimalPipe, CommonModule } from '@angular/common';
import { finalize, delay } from 'rxjs/operators';
import { Product } from '../../../core/services/product.service';
import { CartService } from '../../../core/services/cart.service';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [RouterLink, DecimalPipe, CommonModule],
  template: `
    <article class="group bg-white rounded-lg overflow-hidden flex flex-col h-full shadow-[0_2px_10px_rgba(0,0,0,0.03)] hover:shadow-[0_8px_20px_rgba(0,0,0,0.06)] transition-all duration-300">
      <!-- Image -->
      <a [routerLink]="['/products', product._id]" class="block relative overflow-hidden bg-[#f5f5f5]"
         style="aspect-ratio: 4/5;">
        @if (product.images && product.images.length > 0) {
          <img [src]="product.images[0]"
               [alt]="product.title"
               class="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-700 ease-out"
               loading="lazy" />
        } @else {
          <div class="w-full h-full flex items-center justify-center text-[#c1c8c2]">
            <span class="material-symbols-outlined text-5xl">image</span>
          </div>
        }
      </a>

      <!-- Content -->
      <div class="p-6 flex flex-col flex-grow bg-white">
        <!-- Title -->
        <a [routerLink]="['/products', product._id]">
          <h3 class="text-[#012d1d] font-bold text-xl leading-tight mb-2 hover:opacity-80 transition-opacity"
              style="font-family:'Noto Serif',Georgia,serif">{{ product.title }}</h3>
        </a>
        
        <!-- Subtitle/Description -->
        <p class="text-[#646a66] text-[15px] flex-grow line-clamp-1 mb-4">{{ product.description }}</p>

        <!-- Price -->
        <div class="mt-auto">
          <span class="text-[#012d1d] font-bold text-sm">
            \${{ product.price | number:'1.2-2' }}
          </span>
        </div>
      </div>
    </article>
  `,
})
export class ProductCardComponent {
  private readonly cartService = inject(CartService);

  @Input({ required: true }) product!: Product;
  @Input() showBadge = false;
  @Input() reviewCount = 0;

  protected readonly stars = [1, 2, 3, 4, 5];
  protected readonly isAdding = signal(false);

  protected onAddToCart(event: Event): void {
    event.preventDefault();
    event.stopPropagation();
    
    if (this.isAdding()) return;
    
    this.isAdding.set(true);
    
    this.cartService.addToCart(this.product._id, 1)
      .pipe(
        delay(500), // Artificial delay of 500ms to prevent the flicker effect
        finalize(() => {
          this.isAdding.set(false);
        })
      )
      .subscribe({
        next: () => {},
        error: (err) => {
          console.error('Failed to add item to cart', err);
        }
      });
  }
}
