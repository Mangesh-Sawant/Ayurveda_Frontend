import { Component, OnInit, inject, signal, Input } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink, ActivatedRoute } from '@angular/router';
import { MetaService } from '../../../../core/services/meta.service';
import { ProductService, Product } from '../../../../core/services/product.service';

@Component({
  selector: 'app-admin-product-form',
  standalone: true,
  imports: [FormsModule, RouterLink],
  template: `
    <div class="p-8 max-w-3xl">
      <div class="flex items-center gap-3 mb-8">
        <a routerLink="/admin/products"
           class="text-[#414844] hover:text-[#012d1d] transition-colors">
          <span class="material-symbols-outlined">arrow_back</span>
        </a>
        <h1 class="text-headline-lg text-[#012d1d]">{{ isEdit ? 'Edit' : 'Add' }} Product</h1>
      </div>

      @if (error()) {
        <div class="bg-[#ffdad6] text-[#93000a] rounded-lg px-4 py-3 text-sm mb-6">{{ error() }}</div>
      }

      <form #productForm="ngForm" (ngSubmit)="productForm.form.valid && save()" class="space-y-6">
        <!-- Title -->
        <div class="bg-white rounded-xl border border-[#c1c8c2]/50 p-6 space-y-5">
          <h2 class="font-semibold text-[#012d1d] text-sm uppercase tracking-wider">Basic Information</h2>
          <div class="flex flex-col gap-1.5">
            <label class="text-xs font-bold text-[#012d1d] uppercase tracking-wide">Product Title *</label>
            <input type="text" [(ngModel)]="form.title" name="title" required
                   class="border border-[#c1c8c2] rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#012d1d]" />
          </div>
          <div class="flex flex-col gap-1.5">
            <label class="text-xs font-bold text-[#012d1d] uppercase tracking-wide">Description</label>
            <textarea [(ngModel)]="form.description" name="description" rows="4"
                      class="border border-[#c1c8c2] rounded-lg px-4 py-3 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-[#012d1d]"></textarea>
          </div>
          <div class="grid grid-cols-2 gap-4">
            <div class="flex flex-col gap-1.5">
              <label class="text-xs font-bold text-[#012d1d] uppercase tracking-wide">Category</label>
              <select [(ngModel)]="form.category" name="category"
                      class="border border-[#c1c8c2] rounded-lg px-4 py-3 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#012d1d]">
                <option value="general">General</option>
                <option value="wellness">Wellness</option>
                <option value="herbal">Herbal</option>
                <option value="skincare">Skincare</option>
              </select>
            </div>
            <div class="flex flex-col gap-1.5">
              <label class="text-xs font-bold text-[#012d1d] uppercase tracking-wide">Product Type</label>
              <input type="text" [(ngModel)]="form.productType" name="productType"
                     placeholder="e.g. Churna, Capsules, Oil"
                     class="border border-[#c1c8c2] rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#012d1d]" />
            </div>
          </div>
        </div>

        <!-- Pricing -->
        <div class="bg-white rounded-xl border border-[#c1c8c2]/50 p-6 space-y-5">
          <h2 class="font-semibold text-[#012d1d] text-sm uppercase tracking-wider">Pricing & Inventory</h2>
          <div class="grid grid-cols-2 gap-4">
            <div class="flex flex-col gap-1.5">
              <label class="text-xs font-bold text-[#012d1d] uppercase tracking-wide">Price (₹) *</label>
              <input type="number" [(ngModel)]="form.price" name="price" required min="1"
                     class="border border-[#c1c8c2] rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#012d1d]" />
            </div>
            <div class="flex flex-col gap-1.5">
              <label class="text-xs font-bold text-[#012d1d] uppercase tracking-wide">Stock *</label>
              <input type="number" [(ngModel)]="form.stock" name="stock" required min="0"
                     class="border border-[#c1c8c2] rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#012d1d]" />
            </div>
          </div>
        </div>

        <!-- Images -->
        <div class="bg-white rounded-xl border border-[#c1c8c2]/50 p-6 space-y-4">
          <h2 class="font-semibold text-[#012d1d] text-sm uppercase tracking-wider">Product Images (max 5)</h2>
          <p class="text-xs text-[#414844]">Enter image URLs below (up to 5)</p>
          @for (img of form.images; track $index) {
            <div class="flex gap-3 items-center">
              <input type="url" [(ngModel)]="form.images[$index]" [name]="'img' + $index"
                     placeholder="https://..."
                     class="flex-1 border border-[#c1c8c2] rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#012d1d]" />
              @if ($index > 0) {
                <button type="button" (click)="removeImage($index)"
                        class="text-[#ba1a1a] hover:opacity-70 p-1">
                  <span class="material-symbols-outlined text-[20px]">remove_circle</span>
                </button>
              }
            </div>
          }
          @if (form.images.length < 5) {
            <button type="button" (click)="addImage()"
                    class="flex items-center gap-2 text-sm text-[#0e6c4a] font-semibold hover:opacity-70">
              <span class="material-symbols-outlined text-[18px]">add_circle</span> Add another image
            </button>
          }
        </div>

        <!-- Actions -->
        <div class="flex gap-4">
          <button type="submit" [disabled]="loading() || !productForm.form.valid"
                  class="bg-[#012d1d] text-white px-8 py-3 rounded font-bold text-sm uppercase
                         hover:bg-[#1b4332] disabled:opacity-60 transition-colors soft-shadow">
            @if (loading()) { Saving... } @else { {{ isEdit ? 'Save Changes' : 'Create Product' }} }
          </button>
          <a routerLink="/admin/products"
             class="px-8 py-3 rounded border border-[#c1c8c2] text-sm font-semibold text-[#414844] hover:bg-[#f3f4f5] transition-colors">
            Cancel
          </a>
        </div>
      </form>
    </div>
  `,
})
export class AdminProductFormComponent implements OnInit {
  @Input() id?: string;

  private readonly meta = inject(MetaService);
  private readonly productService = inject(ProductService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);

  protected get isEdit(): boolean { return !!this.id; }
  protected readonly loading = signal(false);
  protected readonly error = signal('');

  protected form = {
    title: '',
    description: '',
    category: 'general',
    productType: '',
    price: 0,
    stock: 0,
    images: [''],
  };

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const routeId = params.get('id');
      this.id = routeId || undefined;
      
      this.meta.set({ title: this.isEdit ? 'Edit Product | Admin' : 'Add Product | Admin' });
      if (this.isEdit && this.id) {
        this.productService.getProduct(this.id).subscribe({
          next: p => {
            this.form = {
              title: p.title || '',
              description: p.description || '',
              category: p.category || 'general',
              productType: p.productType || '',
              price: p.price || 0,
              stock: p.stock || 0,
              images: p.images && p.images.length > 0 ? [...p.images] : ['']
            };
          },
          error: err => {
            this.error.set(err.error?.message ?? 'Failed to load product details.');
          }
        });
      } else {
        // Reset form for "Add Product" case
        this.form = {
          title: '',
          description: '',
          category: 'general',
          productType: '',
          price: 0,
          stock: 0,
          images: [''],
        };
      }
    });
  }

  protected addImage(): void { if (this.form.images.length < 5) this.form.images.push(''); }
  protected removeImage(i: number): void { this.form.images.splice(i, 1); }

  protected save(): void {
    this.loading.set(true);
    this.error.set('');
    
    const payload = {
      ...this.form,
      images: this.form.images.filter(Boolean)
    };

    const req$ = this.isEdit
      ? this.productService.updateProduct(this.id!, payload)
      : this.productService.createProduct(payload);
    req$.subscribe({
      next: () => this.router.navigate(['/admin/products']),
      error: err => { this.error.set(err.error?.message ?? 'Failed to save product.'); this.loading.set(false); },
    });
  }
}
