import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MetaService } from '../../../../core/services/meta.service';
import { ProductService, Product } from '../../../../core/services/product.service';
import { BadgeComponent } from '../../../../shared/components/badge/badge.component';
import { SpinnerComponent } from '../../../../shared/components/spinner/spinner.component';
import { ModalComponent } from '../../../../shared/components/modal/modal.component';
import { DecimalPipe } from '@angular/common';

@Component({
  selector: 'app-admin-product-list',
  standalone: true,
  imports: [RouterLink, BadgeComponent, SpinnerComponent, ModalComponent, DecimalPipe],
  template: `
    <div class="p-8">
      <div class="flex items-center justify-between mb-8">
        <h1 class="text-headline-lg text-[#012d1d]">Products</h1>
        <a routerLink="/admin/products/add"
           class="flex items-center gap-2 bg-[#012d1d] text-white px-5 py-2.5 rounded text-sm font-bold uppercase hover:bg-[#1b4332] transition-colors">
          <span class="material-symbols-outlined text-[18px]">add</span> Add Product
        </a>
      </div>

      @if (loading()) {
        <app-spinner />
      } @else {
        <div class="bg-white rounded-xl border border-[#c1c8c2]/50 overflow-hidden">
          <table class="w-full text-sm">
            <thead class="bg-[#f3f4f5] border-b border-[#c1c8c2]/50">
              <tr>
                <th class="text-left px-6 py-4 text-xs font-bold text-[#012d1d] uppercase tracking-wider">Product</th>
                <th class="text-left px-6 py-4 text-xs font-bold text-[#012d1d] uppercase tracking-wider hidden md:table-cell">Category</th>
                <th class="text-right px-6 py-4 text-xs font-bold text-[#012d1d] uppercase tracking-wider">Price</th>
                <th class="text-right px-6 py-4 text-xs font-bold text-[#012d1d] uppercase tracking-wider hidden md:table-cell">Stock</th>
                <th class="text-right px-6 py-4 text-xs font-bold text-[#012d1d] uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-[#c1c8c2]/30">
              @for (product of products(); track product._id) {
                <tr class="hover:bg-[#f3f4f5] transition-colors">
                  <td class="px-6 py-4">
                    <div class="flex items-center gap-3">
                      <div class="w-10 h-10 rounded-lg overflow-hidden bg-[#edeeef] shrink-0">
                        @if (product?.images?.[0]) {
                          <img [src]="product.images[0]" [alt]="product.title" class="w-full h-full object-cover" />
                        }
                      </div>
                      <div>
                        <p class="font-semibold text-[#012d1d]">{{ product.title }}</p>
                        <p class="text-xs text-[#414844] truncate max-w-[200px]">{{ product.description }}</p>
                      </div>
                    </div>
                  </td>
                  <td class="px-6 py-4 hidden md:table-cell">
                    <app-badge variant="info">{{ product.category }}</app-badge>
                  </td>
                  <td class="px-6 py-4 text-right font-semibold text-[#012d1d]">₹{{ product.price | number:'1.0-0' }}</td>
                  <td class="px-6 py-4 text-right hidden md:table-cell">
                    <app-badge [variant]="product.stock > 0 ? 'success' : 'error'">{{ product.stock }}</app-badge>
                  </td>
                  <td class="px-6 py-4 text-right">
                    <div class="flex items-center justify-end gap-2">
                      <a [routerLink]="['/admin/products', product._id, 'edit']"
                         class="p-1.5 rounded hover:bg-[#edeeef] text-[#414844] hover:text-[#012d1d] transition-colors">
                        <span class="material-symbols-outlined text-[18px]">edit</span>
                      </a>
                      <button (click)="confirmDelete(product)"
                              class="p-1.5 rounded hover:bg-[#ffdad6] text-[#414844] hover:text-[#93000a] transition-colors">
                        <span class="material-symbols-outlined text-[18px]">delete</span>
                      </button>
                    </div>
                  </td>
                </tr>
              }
            </tbody>
          </table>
        </div>
      }

      <!-- Delete Confirm Modal -->
      <app-modal [open]="showDelete()" title="Delete Product" (closeChange)="showDelete.set(false)">
        <p class="text-sm text-[#414844] mb-6">
          Are you sure you want to delete <strong class="text-[#012d1d]">{{ deleteTarget()?.title }}</strong>? This cannot be undone.
        </p>
        <div class="flex gap-3 justify-end">
          <button (click)="showDelete.set(false)"
                  class="px-4 py-2 text-sm font-semibold text-[#414844] border border-[#c1c8c2] rounded hover:bg-[#f3f4f5]">
            Cancel
          </button>
          <button (click)="deleteProduct()"
                  class="px-4 py-2 text-sm font-semibold text-white bg-[#ba1a1a] rounded hover:bg-[#93000a]">
            Delete
          </button>
        </div>
      </app-modal>
    </div>
  `,
})
export class AdminProductListComponent implements OnInit {
  private readonly meta = inject(MetaService);
  private readonly productService = inject(ProductService);
  protected readonly products = signal<Product[]>([]);
  protected readonly loading = signal(true);
  protected readonly showDelete = signal(false);
  protected readonly deleteTarget = signal<Product | null>(null);

  ngOnInit(): void {
    this.meta.set({ title: 'Products | Admin' });
    this.productService.getProducts({ limit: 50 }).subscribe({
      next: res => { this.products.set(res.products); this.loading.set(false); },
      error: () => this.loading.set(false),
    });
  }

  protected confirmDelete(product: Product): void {
    this.deleteTarget.set(product);
    this.showDelete.set(true);
  }

  protected deleteProduct(): void {
    const target = this.deleteTarget();
    if (!target) return;
    this.productService.deleteProduct(target._id).subscribe(() => {
      this.products.update(list => list.filter(p => p._id !== target._id));
      this.showDelete.set(false);
    });
  }
}
