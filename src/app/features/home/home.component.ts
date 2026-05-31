import { Component, OnInit, OnDestroy, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MetaService } from '../../core/services/meta.service';
import { ProductService, Product } from '../../core/services/product.service';
import { BannerService, Banner } from '../../core/services/banner.service';
import { ProductCardComponent } from '../../shared/components/product-card/product-card.component';
import { SpinnerComponent } from '../../shared/components/spinner/spinner.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink, CommonModule, ProductCardComponent, SpinnerComponent],
  template: `
    <!-- Hero Carousel -->
    <section class="relative min-h-[650px] flex items-center justify-center overflow-hidden bg-[#edeeef] group">
      @if (bannersLoading()) {
        <app-spinner />
      } @else if (banners().length > 0) {
        @for (banner of banners(); track banner._id; let i = $index) {
          <div class="absolute inset-0 transition-opacity duration-1000"
               [ngClass]="{'opacity-100 z-10': currentSlide() === i, 'opacity-0 z-0': currentSlide() !== i}">
            <div class="absolute inset-0 z-0">
              <img [src]="banner.imageUrl"
                   alt="Hero banner"
                   class="w-full h-full object-cover opacity-50" />
              <!-- Gradient overlay using the banner's background color if provided, else default -->
              <div class="absolute inset-0 bg-gradient-to-r from-white/95 via-white/80 to-transparent" 
                   [style.background]="banner.backgroundColor ? 'linear-gradient(to right, ' + banner.backgroundColor + 'E6, transparent)' : ''"></div>
            </div>
            
            <div class="container-max relative z-10 flex h-full items-center py-20">
              <div class="flex flex-col gap-6 max-w-xl animate-fade-in-up">
                <span class="text-xs font-bold tracking-widest uppercase"
                      [ngClass]="banner.backgroundColor ? 'text-white/80' : 'text-[#1b4332]'">
                  {{ banner.subtitle }}
                </span>
                <h1 class="text-display-lg leading-tight"
                    [ngClass]="banner.backgroundColor ? 'text-white' : 'text-[#012d1d]'">
                  {{ banner.title }}
                </h1>
                
                <div class="flex gap-4 mt-2">
                  @if (banner.link && (banner.link.startsWith('http://') || banner.link.startsWith('https://'))) {
                    <a [href]="banner.link"
                       target="_blank" rel="noopener noreferrer"
                       class="px-8 py-3 rounded uppercase text-sm font-bold transition-colors soft-shadow"
                       [ngClass]="banner.backgroundColor ? 'bg-white text-black hover:bg-gray-100' : 'bg-[#550009] text-white hover:bg-[#7e0013]'">
                      Shop Now
                    </a>
                  } @else {
                    <a [routerLink]="banner.link || '/products'"
                       class="px-8 py-3 rounded uppercase text-sm font-bold transition-colors soft-shadow"
                       [ngClass]="banner.backgroundColor ? 'bg-white text-black hover:bg-gray-100' : 'bg-[#550009] text-white hover:bg-[#7e0013]'">
                      Shop Now
                    </a>
                  }
                </div>
              </div>
            </div>
          </div>
        }

        <!-- Carousel Controls -->
        @if (banners().length > 1) {
          <button (click)="prevSlide()" 
                  class="absolute left-4 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full bg-white/50 hover:bg-white/90 text-black transition-all opacity-0 group-hover:opacity-100">
            <span class="material-symbols-outlined">chevron_left</span>
          </button>
          <button (click)="nextSlide()" 
                  class="absolute right-4 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full bg-white/50 hover:bg-white/90 text-black transition-all opacity-0 group-hover:opacity-100">
            <span class="material-symbols-outlined">chevron_right</span>
          </button>

          <!-- Indicators -->
          <div class="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex gap-2">
            @for (banner of banners(); track banner._id; let i = $index) {
              <button (click)="setSlide(i)" 
                      class="w-2.5 h-2.5 rounded-full transition-all"
                      [ngClass]="currentSlide() === i ? 'bg-black w-6' : 'bg-black/40 hover:bg-black/60'"></button>
            }
          </div>
        }
      } @else {
        <!-- Fallback Hero (if no banners) -->
        <div class="absolute inset-0 z-0">
          <img src="https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=1600&q=80" alt="Fallback" class="w-full h-full object-cover opacity-50" />
          <div class="absolute inset-0 bg-gradient-to-r from-white/90 to-white/40"></div>
        </div>
        <div class="container-max relative z-10 py-20">
          <div class="flex flex-col gap-6 max-w-xl animate-fade-in-up">
            <h1 class="text-display-lg text-[#012d1d] leading-tight">Welcome to Ayurveda</h1>
            <a routerLink="/products" class="self-start bg-[#550009] text-white px-8 py-3 rounded uppercase text-sm font-bold hover:bg-[#7e0013]">Shop Now</a>
          </div>
        </div>
      }
    </section>

    <!-- Explore by Concern -->
    <section class="py-24 container-max">
      <div class="text-center mb-16">
        <h2 class="text-headline-lg text-[#012d1d] mb-4">Explore by Concern</h2>
        <p class="text-body-md text-[#414844] max-w-2xl mx-auto">Targeted Ayurvedic solutions designed to restore balance and promote holistic well-being.</p>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6" style="grid-auto-rows:250px">
        <!-- Large card -->
        <div class="group relative overflow-hidden rounded-xl bg-[#e7e8e9] md:col-span-2 md:row-span-2 flex items-end p-8 cursor-pointer">
          <img src="https://images.unsplash.com/photo-1540420773420-3366772f4999?w=800&q=80"
               alt="Digestive Wellness"
               class="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
          <div class="absolute inset-0 bg-gradient-to-t from-[#012d1d]/80 via-[#012d1d]/30 to-transparent"></div>
          <div class="relative z-10">
            <h3 class="text-headline-md text-white mb-2">Digestive Wellness</h3>
            <p class="text-white/80 text-sm mb-4 max-w-sm">Restore gut health with time-tested herbal formulations.</p>
            <a routerLink="/products" class="text-[#a0f4c8] text-sm font-bold flex items-center gap-2 group-hover:gap-4 transition-all uppercase">
              Explore <span class="material-symbols-outlined text-[18px]">arrow_forward</span>
            </a>
          </div>
        </div>
        <!-- Small cards -->
        @for (cat of categories; track cat.label) {
          <div class="group relative overflow-hidden rounded-xl bg-[#e7e8e9] flex items-end p-6 cursor-pointer">
            <img [src]="cat.img" [alt]="cat.label"
                 class="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
            <div class="absolute inset-0 bg-gradient-to-t from-[#012d1d]/80 to-transparent"></div>
            <div class="relative z-10">
              <h3 class="text-white font-semibold text-lg" style="font-family:'Noto Serif',Georgia,serif">{{ cat.label }}</h3>
              <a routerLink="/products" class="text-[#a0f4c8] text-xs font-bold flex items-center gap-2 mt-2 uppercase">
                Explore <span class="material-symbols-outlined text-[16px]">arrow_forward</span>
              </a>
            </div>
          </div>
        }
      </div>
    </section>

    <!-- Top Products -->
    <section class="py-24 bg-[#f3f4f5]">
      <div class="container-max">
        <div class="flex justify-between items-end mb-12">
          <div>
            <h2 class="text-headline-lg text-[#012d1d] mb-2">Our Top Products</h2>
            <p class="text-body-md text-[#414844]">Curated solutions for your daily wellness regimen.</p>
          </div>
          <a routerLink="/products" class="hidden md:flex items-center gap-2 text-[#012d1d] text-sm font-bold uppercase hover:opacity-70">
            View All <span class="material-symbols-outlined text-[18px]">arrow_forward</span>
          </a>
        </div>

        @if (productsLoading()) {
          <app-spinner />
        } @else {
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            @for (product of products(); track product._id) {
              <app-product-card [product]="product" [showBadge]="$index === 0" [reviewCount]="124" />
            }
          </div>
        }
      </div>
    </section>

    <!-- Trust Bar -->
    <section class="py-16 bg-[#012d1d] text-white">
      <div class="container-max grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-x divide-[#1b4332]">
        @for (trust of trustItems; track trust.label) {
          <div class="flex flex-col items-center gap-3 px-4">
            <span class="material-symbols-outlined text-[32px] text-[#a0f4c8]">{{ trust.icon }}</span>
            <h4 class="text-xs font-bold uppercase tracking-wider">{{ trust.label }}</h4>
            <p class="text-[10px] text-white/70 hidden md:block">{{ trust.desc }}</p>
          </div>
        }
      </div>
    </section>

    <!-- CTA -->
    <section class="py-24 container-max text-center">
      <h2 class="text-headline-lg text-[#012d1d] mb-4">Ready to Start Your Wellness Journey?</h2>
      <p class="text-body-lg text-[#414844] max-w-xl mx-auto mb-8">
        Join thousands of satisfied customers who have transformed their health with our authentic Ayurvedic formulations.
      </p>
      <a routerLink="/products"
         class="inline-block bg-[#012d1d] text-white px-10 py-4 rounded uppercase text-sm font-bold hover:bg-[#1b4332] transition-colors soft-shadow">
        Browse All Products
      </a>
    </section>
  `,
})
export class HomeComponent implements OnInit, OnDestroy {
  private readonly meta = inject(MetaService);
  private readonly productService = inject(ProductService);
  private readonly bannerService = inject(BannerService);

  protected readonly products = signal<Product[]>([]);
  protected readonly productsLoading = signal(true);
  
  protected readonly banners = signal<Banner[]>([]);
  protected readonly bannersLoading = signal(true);
  protected readonly currentSlide = signal(0);
  private slideInterval: any;

  protected readonly categories = [
    { label: 'Weight Maintenance', img: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=400&q=80' },
    { label: 'Immunity Boost', img: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&q=80' },
    { label: 'Skin & Hair Care', img: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=400&q=80' },
  ];

  protected readonly trustItems = [
    { icon: 'eco',            label: '100% Natural',    desc: 'Pure, potent ingredients sourced directly from nature.' },
    { icon: 'verified',       label: 'FDA Approved',    desc: 'Rigorously tested for safety and efficacy.' },
    { icon: 'local_shipping', label: 'Free Shipping',   desc: 'On all orders above ₹999 nationwide.' },
    { icon: 'security',       label: 'Secure Payments', desc: 'Encrypted, safe, and reliable transactions.' },
  ];

  ngOnInit(): void {
    this.meta.setDefault();
    
    // Fetch Products
    this.productService.getProducts({ limit: 4 }).subscribe({
      next: res => { this.products.set(res.products); this.productsLoading.set(false); },
      error: () => this.productsLoading.set(false),
    });
    
    // Fetch Banners
    this.bannerService.getActiveBanners().subscribe({
      next: res => {
        this.banners.set(res);
        this.bannersLoading.set(false);
        if (res.length > 1) {
          this.startCarousel();
        }
      },
      error: () => this.bannersLoading.set(false),
    });
  }
  
  ngOnDestroy(): void {
    if (this.slideInterval) {
      clearInterval(this.slideInterval);
    }
  }

  private startCarousel(): void {
    this.slideInterval = setInterval(() => {
      this.nextSlide();
    }, 6000);
  }

  protected nextSlide(): void {
    const total = this.banners().length;
    if (total > 0) {
      this.currentSlide.update(i => (i + 1) % total);
      this.resetInterval();
    }
  }

  protected prevSlide(): void {
    const total = this.banners().length;
    if (total > 0) {
      this.currentSlide.update(i => (i - 1 + total) % total);
      this.resetInterval();
    }
  }

  protected setSlide(index: number): void {
    this.currentSlide.set(index);
    this.resetInterval();
  }

  private resetInterval(): void {
    if (this.slideInterval) {
      clearInterval(this.slideInterval);
      this.startCarousel();
    }
  }
}
