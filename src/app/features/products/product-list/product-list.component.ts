import { Component, OnInit, inject, signal, computed } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { MetaService } from '../../../core/services/meta.service';
import { ProductService, Product, ProductFilters } from '../../../core/services/product.service';
import { ProductCardComponent } from '../../../shared/components/product-card/product-card.component';
import { SpinnerComponent } from '../../../shared/components/spinner/spinner.component';
import { PaginationComponent } from '../../../shared/components/pagination/pagination.component';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule, FormsModule, ProductCardComponent, SpinnerComponent],
  template: `
    <div class="container-max py-12 flex flex-col md:flex-row gap-12">
      <!-- Sidebar Filters -->
      <aside class="w-full md:w-48 shrink-0">
        <h3 class="text-xs font-bold text-[#012d1d] uppercase tracking-widest mb-6">Categories</h3>
        <ul class="space-y-4 mb-10">
          @for (cat of categories; track cat.value) {
            <li>
              <label class="flex items-center gap-3 cursor-pointer group">
                <div class="relative flex items-center justify-center w-5 h-5 rounded border"
                     [ngClass]="selectedCategories().includes(cat.value) ? 'bg-[#012d1d] border-[#012d1d]' : 'border-[#c1c8c2] bg-transparent'">
                  <input type="checkbox"
                         [checked]="selectedCategories().includes(cat.value)"
                         (change)="toggleCategory(cat.value)"
                         class="absolute opacity-0 w-full h-full cursor-pointer" />
                  @if (selectedCategories().includes(cat.value)) {
                    <span class="material-symbols-outlined text-white text-[14px] pointer-events-none">check</span>
                  }
                </div>
                <span class="text-sm transition-colors"
                      [ngClass]="selectedCategories().includes(cat.value) ? 'text-[#012d1d] font-bold' : 'text-[#414844] group-hover:text-[#012d1d]'">
                  {{ cat.label }}
                </span>
              </label>
            </li>
          }
        </ul>

        <div class="w-full h-px bg-[#c1c8c2]/30 mb-8"></div>

        <h3 class="text-xs font-bold text-[#012d1d] uppercase tracking-widest mb-6">Price Range</h3>
        <div class="space-y-4">
          <input type="range" min="0" max="100" step="1"
                 [(ngModel)]="maxPrice"
                 (ngModelChange)="applyFilters()"
                 class="w-full h-1 bg-[#c1c8c2] rounded-lg appearance-none cursor-pointer accent-[#012d1d]" />
          <div class="flex justify-between text-xs font-bold text-[#414844]">
            <span>$0</span>
            <span>$100+</span>
          </div>
        </div>
      </aside>

      <!-- Main -->
      <div class="flex-1">
        <div class="flex flex-col sm:flex-row sm:justify-between sm:items-end mb-10 gap-4">
          <h1 class="text-[32px] font-bold text-[#012d1d] leading-none" style="font-family:'Noto Serif',Georgia,serif">All Products</h1>
          
          <div class="flex items-center gap-2 text-sm text-[#414844] mb-1">
            <span>Sort by:</span>
            <div class="relative flex items-center">
              <select [(ngModel)]="sortBy" (ngModelChange)="applyFilters()"
                      class="appearance-none bg-transparent font-bold text-[#012d1d] focus:outline-none pr-5 cursor-pointer">
                <option value="">Featured</option>
                <option value="price_asc">Price: Low to High</option>
                <option value="price_desc">Price: High to Low</option>
                <option value="newest">Newest First</option>
              </select>
              <span class="material-symbols-outlined absolute right-0 pointer-events-none text-[16px] text-[#414844]">expand_more</span>
            </div>
          </div>
        </div>

        @if (loading()) {
          <app-spinner />
        } @else if (products().length === 0) {
          <div class="text-center py-24 text-[#414844]">
            <span class="material-symbols-outlined text-6xl text-[#c1c8c2] block mb-4">inventory_2</span>
            <p class="text-lg font-semibold">No products found</p>
            <p class="text-sm mt-2">Try adjusting your filters</p>
          </div>
        } @else {
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-12">
            @for (product of products(); track product._id) {
              <app-product-card [product]="product" />
            }
          </div>
          
          <!-- LOAD MORE BUTTON -->
          <div class="mt-16 flex justify-center">
            <button class="bg-[#1b4332] text-white px-8 py-3 rounded text-sm font-bold tracking-widest uppercase hover:bg-[#012d1d] transition-colors shadow-sm">
              Load More
            </button>
          </div>
        }
      </div>
    </div>
  `,
})
export class ProductListComponent implements OnInit {
  private readonly meta = inject(MetaService);
  private readonly productService = inject(ProductService);
  private readonly route = inject(ActivatedRoute);

  protected readonly products = signal<Product[]>([]);
  protected readonly loading = signal(true);
  protected readonly total = signal(0);
  protected readonly page = signal(1);
  protected readonly selectedCategories = signal<string[]>([]);
  protected maxPrice = 5000;
  protected sortBy = '';
  protected readonly pageSize = 9;

  protected readonly categories = [
    { label: 'General',   value: 'general' },
    { label: 'Wellness',  value: 'wellness' },
    { label: 'Herbal',    value: 'herbal' },
    { label: 'Skincare',  value: 'skincare' },
  ];

  ngOnInit(): void {
    this.meta.set({ title: 'Wellness Products - Ayurveda', description: 'Browse our full range of premium Ayurvedic products.' });
    this.route.queryParams.subscribe(params => {
      if (params['category']) this.selectedCategories.set([params['category']]);
      this.loadProducts();
    });
  }

  protected toggleCategory(value: string): void {
    const current = this.selectedCategories();
    if (current.includes(value)) {
      this.selectedCategories.set(current.filter(c => c !== value));
    } else {
      this.selectedCategories.set([...current, value]);
    }
    this.page.set(1);
    this.loadProducts();
  }

  protected applyFilters(): void {
    this.page.set(1);
    this.loadProducts();
  }

  protected onPageChange(p: number): void {
    this.page.set(p);
    this.loadProducts();
  }

  private loadProducts(): void {
    this.loading.set(true);
    const filters: ProductFilters = {
      page: this.page(),
      limit: this.pageSize,
      maxPrice: this.maxPrice,
      sort: this.sortBy,
    };
    if (this.selectedCategories().length === 1) filters.category = this.selectedCategories()[0];
    this.productService.getProducts(filters).subscribe({
      next: res => { this.products.set(res.products); this.total.set(res.total); this.loading.set(false); },
      error: () => this.loading.set(false),
    });
  }
}
