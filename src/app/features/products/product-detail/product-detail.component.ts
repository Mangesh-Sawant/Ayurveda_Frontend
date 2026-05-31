import { Component, OnInit, inject, signal, Input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DecimalPipe } from '@angular/common';
import { MetaService } from '../../../core/services/meta.service';
import { ProductService, Product } from '../../../core/services/product.service';
import { CartService } from '../../../core/services/cart.service';
import { StarRatingComponent } from '../../../shared/components/star-rating/star-rating.component';
import { SpinnerComponent } from '../../../shared/components/spinner/spinner.component';
import { BadgeComponent } from '../../../shared/components/badge/badge.component';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [RouterLink, DecimalPipe, StarRatingComponent, SpinnerComponent, BadgeComponent],
  template: `
    @if (loading()) {
      <app-spinner />
    } @else if (product()) {
      <div class="container-max py-12">
        <!-- Breadcrumb -->
        <nav class="flex items-center gap-2 text-xs text-[#414844] mb-8">
          <a routerLink="/" class="hover:text-[#012d1d]">Home</a>
          <span class="material-symbols-outlined text-[14px]">chevron_right</span>
          <a routerLink="/products" class="hover:text-[#012d1d]">Products</a>
          <span class="material-symbols-outlined text-[14px]">chevron_right</span>
          <span class="text-[#012d1d] font-semibold">{{ product()!.title }}</span>
        </nav>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
          <!-- Images -->
          <div class="flex flex-col gap-3">
            <div class="aspect-square rounded-xl overflow-hidden bg-[#edeeef]">
              @if (product()!.images && product()!.images.length > 0) {
                <img [src]="activeImage()" [alt]="product()!.title"
                     class="w-full h-full object-cover" />
              } @else {
                <div class="w-full h-full flex items-center justify-center text-[#c1c8c2]">
                  <span class="material-symbols-outlined text-6xl">image</span>
                </div>
              }
            </div>
            @if (product()!.images && product()!.images.length > 1) {
              <div class="flex gap-3">
                @for (img of product()!.images; track $index) {
                  <button (click)="activeImage.set(img)"
                          [class.ring-2]="activeImage() === img"
                          [class.ring-[#012d1d]]="activeImage() === img"
                          class="w-20 h-20 rounded-lg overflow-hidden bg-[#edeeef] shrink-0">
                    <img [src]="img" [alt]="'Image ' + ($index + 1)" class="w-full h-full object-cover" />
                  </button>
                }
              </div>
            }
          </div>

          <!-- Details -->
          <div class="flex flex-col gap-6">
            <div>
              @if (product()!.productType) {
                <span class="text-xs font-bold text-[#0e6c4a] uppercase tracking-wider">{{ product()!.productType }}</span>
              }
              <h1 class="text-headline-lg text-[#012d1d] mt-2">{{ product()!.title }}</h1>
            </div>

            <app-star-rating [rating]="4.5" [count]="124" [size]="18" />

            <div class="flex items-baseline gap-3">
              <span class="text-3xl font-bold text-[#012d1d]" style="font-family:'Noto Serif',Georgia,serif">
                ₹{{ product()!.price | number:'1.0-0' }}
              </span>
              <app-badge [variant]="product()!.stock > 0 ? 'success' : 'error'">
                {{ product()!.stock > 0 ? 'In Stock (' + product()!.stock + ')' : 'Out of Stock' }}
              </app-badge>
            </div>

            <p class="text-body-md text-[#414844] leading-relaxed">{{ product()!.description }}</p>

            <div class="flex gap-2 items-center">
              <span class="text-sm text-[#414844]">Category:</span>
              <app-badge variant="info">{{ product()!.category }}</app-badge>
            </div>

            <!-- Quantity + Add to Cart -->
            <div class="flex items-center gap-4 mt-2">
              <div class="flex items-center border border-[#c1c8c2] rounded overflow-hidden">
                <button (click)="decQty()"
                        class="w-10 h-11 flex items-center justify-center hover:bg-[#edeeef] transition-colors text-[#012d1d]">
                  <span class="material-symbols-outlined text-[20px]">remove</span>
                </button>
                <span class="px-4 font-semibold text-[#012d1d]">{{ qty }}</span>
                <button (click)="incQty()"
                        class="w-10 h-11 flex items-center justify-center hover:bg-[#edeeef] transition-colors text-[#012d1d]">
                  <span class="material-symbols-outlined text-[20px]">add</span>
                </button>
              </div>
              <button (click)="addToCart()"
                      [disabled]="product()!.stock === 0 || adding()"
                      class="flex-1 bg-[#012d1d] text-white py-3 px-6 rounded font-bold text-sm uppercase
                             hover:bg-[#1b4332] disabled:opacity-50 disabled:cursor-not-allowed transition-colors soft-shadow">
                @if (adding()) { Adding... } @else { Add to Cart }
              </button>
            </div>

            <!-- Trust badges -->
            <div class="flex gap-6 pt-4 border-t border-[#c1c8c2]/30">
              @for (t of trust; track t.icon) {
                <div class="flex items-center gap-2 text-xs text-[#414844]">
                  <span class="material-symbols-outlined text-[#0e6c4a] text-[18px]">{{ t.icon }}</span>
                  {{ t.label }}
                </div>
              }
            </div>
          </div>
        </div>
      </div>
    } @else {
      <div class="container-max py-24 text-center text-[#414844]">
        <span class="material-symbols-outlined text-6xl text-[#c1c8c2] block mb-4">search_off</span>
        <h2 class="text-xl font-semibold mb-4">Product not found</h2>
        <a routerLink="/products" class="text-[#012d1d] font-bold underline">Browse all products</a>
      </div>
    }
  `,
})
export class ProductDetailComponent implements OnInit {
  @Input() id!: string;

  private readonly meta = inject(MetaService);
  private readonly productService = inject(ProductService);
  private readonly cartService = inject(CartService);

  protected readonly product = signal<Product | null>(null);
  protected readonly loading = signal(true);
  protected readonly activeImage = signal('');
  protected readonly adding = signal(false);
  protected qty = 1;

  protected readonly trust = [
    { icon: 'eco',            label: 'Natural' },
    { icon: 'verified',       label: 'Certified' },
    { icon: 'local_shipping', label: 'Free Shipping' },
  ];

  ngOnInit(): void {
    this.productService.getProduct(this.id).subscribe({
      next: p => {
        this.product.set(p);
        this.activeImage.set(p.images?.[0] ?? '');
        this.meta.set({
          title: p.title,
          description: p.description,
          image: p.images?.[0],
          type: 'product',
          keywords: `${p.title}, ${p.category}, ayurveda, herbal`,
        });
        this.loading.set(false);
      },
      error: () => this.loading.set(false),
    });
  }

  protected decQty(): void { if (this.qty > 1) this.qty--; }
  protected incQty(): void { this.qty++; }

  protected addToCart(): void {
    if (!this.product()) return;
    this.adding.set(true);
    this.cartService.addToCart(this.product()!._id, this.qty).subscribe({
      next: () => this.adding.set(false),
      error: () => this.adding.set(false),
    });
  }
}
