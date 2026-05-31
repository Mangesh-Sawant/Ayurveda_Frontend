import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { BannerService, Banner } from '../../../core/services/banner.service';
import { MetaService } from '../../../core/services/meta.service';
import { SpinnerComponent } from '../../../shared/components/spinner/spinner.component';

@Component({
  selector: 'app-admin-banners',
  standalone: true,
  imports: [CommonModule, FormsModule, SpinnerComponent],
  template: `
    <div class="p-6 md:p-8 max-w-7xl mx-auto">
      <div class="flex justify-between items-end mb-8">
        <div>
          <h1 class="text-2xl font-bold text-[#012d1d] mb-1">Hero Banners</h1>
          <p class="text-sm text-[#414844]">Manage the carousel slides on the home page.</p>
        </div>
        <button (click)="openAddModal()" 
                class="bg-[#012d1d] text-white px-4 py-2 rounded-lg text-sm font-bold uppercase hover:bg-[#1b4332] transition-colors flex items-center gap-2">
          <span class="material-symbols-outlined text-[18px]">add</span>
          Add Slide
        </button>
      </div>

      @if (loading()) {
        <app-spinner />
      } @else if (banners().length === 0) {
        <div class="bg-white rounded-xl border border-[#c1c8c2]/50 p-12 text-center">
          <span class="material-symbols-outlined text-4xl text-[#c1c8c2] mb-3">view_carousel</span>
          <p class="text-[#414844] font-medium">No carousel slides found.</p>
          <button (click)="openAddModal()" class="mt-4 text-[#0e6c4a] font-bold text-sm hover:underline">Add your first slide</button>
        </div>
      } @else {
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          @for (banner of banners(); track banner._id) {
            <div class="bg-white rounded-xl border border-[#c1c8c2]/50 overflow-hidden shadow-sm flex flex-col">
              <div class="h-40 relative">
                <img [src]="banner.imageUrl" alt="Slide image" class="w-full h-full object-cover" />
                <div class="absolute top-2 right-2 flex gap-2">
                  <span *ngIf="banner.active" class="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-md font-bold">ACTIVE</span>
                  <span *ngIf="!banner.active" class="bg-gray-100 text-gray-800 text-xs px-2 py-1 rounded-md font-bold">INACTIVE</span>
                </div>
              </div>
              <div class="p-4 flex-grow flex flex-col">
                <h3 class="font-bold text-[#012d1d] mb-1 line-clamp-1">{{ banner.title }}</h3>
                <p class="text-xs text-[#414844] line-clamp-2 flex-grow">{{ banner.subtitle || 'No subtitle' }}</p>
                
                <div class="flex justify-end gap-2 mt-4 pt-4 border-t border-[#c1c8c2]/30">
                  <button (click)="openEditModal(banner)" class="p-2 text-[#0e6c4a] hover:bg-[#e8f5e9] rounded-full transition-colors" title="Edit">
                    <span class="material-symbols-outlined text-[20px]">edit</span>
                  </button>
                  <button (click)="deleteBanner(banner._id)" class="p-2 text-[#ba1a1a] hover:bg-[#ffedec] rounded-full transition-colors" title="Delete">
                    <span class="material-symbols-outlined text-[20px]">delete</span>
                  </button>
                </div>
              </div>
            </div>
          }
        </div>
      }
    </div>

    <!-- Modal -->
    @if (showModal()) {
      <div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
        <div class="bg-white rounded-xl shadow-xl w-full max-w-md overflow-hidden flex flex-col max-h-[90vh]">
          <div class="p-6 border-b border-[#c1c8c2]/50 flex justify-between items-center">
            <h3 class="text-lg font-bold text-[#012d1d]">{{ isEditing() ? 'Edit Slide' : 'Add Slide' }}</h3>
            <button (click)="closeModal()" class="text-[#414844] hover:text-[#012d1d]">
              <span class="material-symbols-outlined">close</span>
            </button>
          </div>
          
          <div class="p-6 overflow-y-auto">
            <form (ngSubmit)="saveBanner()" class="flex flex-col gap-4">
              <div class="flex flex-col gap-1.5">
                <label class="text-xs font-bold text-[#012d1d] uppercase tracking-wide">Image URL *</label>
                <input type="text" [(ngModel)]="formData.imageUrl" name="imageUrl" required
                       placeholder="https://images.unsplash.com/..."
                       class="border border-[#c1c8c2] rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#012d1d]" />
              </div>
              
              <div class="flex flex-col gap-1.5">
                <label class="text-xs font-bold text-[#012d1d] uppercase tracking-wide">Title *</label>
                <input type="text" [(ngModel)]="formData.title" name="title" required
                       class="border border-[#c1c8c2] rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#012d1d]" />
              </div>
              
              <div class="flex flex-col gap-1.5">
                <label class="text-xs font-bold text-[#012d1d] uppercase tracking-wide">Subtitle</label>
                <input type="text" [(ngModel)]="formData.subtitle" name="subtitle"
                       class="border border-[#c1c8c2] rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#012d1d]" />
              </div>
              
              <div class="flex flex-col gap-1.5">
                <label class="text-xs font-bold text-[#012d1d] uppercase tracking-wide">Link URL (Optional)</label>
                <input type="text" [(ngModel)]="formData.link" name="link" placeholder="/products"
                       class="border border-[#c1c8c2] rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#012d1d]" />
              </div>

              <div class="flex items-center gap-2 mt-2">
                <input type="checkbox" id="activeCheckbox" [(ngModel)]="formData.active" name="active" class="w-4 h-4 accent-[#012d1d]">
                <label for="activeCheckbox" class="text-sm text-[#012d1d] font-medium">Active (Visible on Home Screen)</label>
              </div>
            </form>
          </div>
          
          <div class="p-4 border-t border-[#c1c8c2]/50 bg-[#f8f9fa] flex justify-end gap-3">
            <button type="button" (click)="closeModal()" 
                    class="px-4 py-2 rounded-lg text-sm font-bold text-[#414844] hover:bg-[#e7e8e9] transition-colors">
              Cancel
            </button>
            <button type="button" (click)="saveBanner()" [disabled]="saving()"
                    class="bg-[#012d1d] text-white px-6 py-2 rounded-lg text-sm font-bold hover:bg-[#1b4332] transition-colors disabled:opacity-50 flex items-center gap-2">
              @if (saving()) {
                <span class="material-symbols-outlined animate-spin text-[18px]">sync</span>
              }
              Save Slide
            </button>
          </div>
        </div>
      </div>
    }
  `
})
export class AdminBannersComponent implements OnInit {
  private readonly bannerService = inject(BannerService);
  private readonly meta = inject(MetaService);

  protected readonly banners = signal<Banner[]>([]);
  protected readonly loading = signal(true);
  
  protected readonly showModal = signal(false);
  protected readonly isEditing = signal(false);
  protected readonly saving = signal(false);
  
  protected formData: Partial<Banner> = {
    title: '',
    subtitle: '',
    imageUrl: '',
    link: '',
    active: true
  };
  
  private currentEditId: string | null = null;

  ngOnInit(): void {
    this.meta.set({ title: 'Manage Banners | Admin' });
    this.loadBanners();
  }

  private loadBanners(): void {
    this.loading.set(true);
    this.bannerService.getAllBanners().subscribe({
      next: (res) => {
        this.banners.set(res);
        this.loading.set(false);
      },
      error: () => this.loading.set(false)
    });
  }

  protected openAddModal(): void {
    this.isEditing.set(false);
    this.currentEditId = null;
    this.formData = { title: '', subtitle: '', imageUrl: '', link: '', active: true };
    this.showModal.set(true);
  }

  protected openEditModal(banner: Banner): void {
    this.isEditing.set(true);
    this.currentEditId = banner._id;
    this.formData = { ...banner };
    this.showModal.set(true);
  }

  protected closeModal(): void {
    this.showModal.set(false);
  }

  protected saveBanner(): void {
    if (!this.formData.title || !this.formData.imageUrl) return;
    
    this.saving.set(true);
    
    const request = this.isEditing() && this.currentEditId
      ? this.bannerService.updateBanner(this.currentEditId, this.formData)
      : this.bannerService.createBanner(this.formData);
      
    request.subscribe({
      next: () => {
        this.saving.set(false);
        this.closeModal();
        this.loadBanners();
      },
      error: () => this.saving.set(false)
    });
  }

  protected deleteBanner(id: string): void {
    if (confirm('Are you sure you want to delete this slide?')) {
      this.bannerService.deleteBanner(id).subscribe({
        next: () => this.loadBanners()
      });
    }
  }
}
