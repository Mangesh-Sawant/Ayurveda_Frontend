import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { MetaService } from '../../../core/services/meta.service';
import { AnnouncementService, Announcement } from '../../../core/services/announcement.service';
import { SpinnerComponent } from '../../../shared/components/spinner/spinner.component';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-admin-settings',
  standalone: true,
  imports: [RouterLink, FormsModule, SpinnerComponent, CommonModule],
  template: `
    <div class="p-8 max-w-3xl">
      <h1 class="text-headline-lg text-[#012d1d] mb-8">Store Settings</h1>

      <!-- Top Announcement Bar Management -->
      <div class="bg-white rounded-xl border border-[#c1c8c2]/50 p-8 mb-8">
        <div class="flex items-center gap-3 mb-5">
          <span class="material-symbols-outlined text-[#012d1d]">campaign</span>
          <h2 class="text-xl font-semibold text-[#012d1d]">Top Announcement Bar</h2>
        </div>
        <p class="text-sm text-[#414844] mb-6">Manage the small text banner that appears at the very top of the website (e.g., "EXTRA 10% OFF").</p>
        
        @if (loading()) {
          <app-spinner />
        } @else {
          <form (ngSubmit)="saveAnnouncement()" class="space-y-5">
            <div class="flex flex-col gap-1.5">
              <label class="text-xs font-bold text-[#012d1d] uppercase tracking-wide">Announcement Text *</label>
              <input type="text" [(ngModel)]="announcement.text" name="text" required
                     placeholder="e.g. FREE SHIPPING ON ORDERS OVER $50"
                     class="border border-[#c1c8c2] rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#012d1d]" />
            </div>
            
            <div class="flex flex-col gap-1.5">
              <label class="text-xs font-bold text-[#012d1d] uppercase tracking-wide">Link (optional)</label>
              <input type="url" [(ngModel)]="announcement.link" name="link"
                     placeholder="https://..."
                     class="border border-[#c1c8c2] rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#012d1d]" />
            </div>

            <div class="flex items-center gap-3 py-2">
              <label class="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" [(ngModel)]="announcement.active" name="active" class="sr-only peer">
                <div class="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#012d1d]"></div>
                <span class="ml-3 text-sm font-semibold text-[#012d1d]">Banner Active</span>
              </label>
            </div>
            
            <button type="submit"
                    [disabled]="saving()"
                    class="bg-[#012d1d] text-white px-6 py-2.5 rounded text-sm font-bold uppercase hover:bg-[#1b4332] transition-colors disabled:opacity-50">
              {{ saving() ? 'Saving...' : 'Save Announcement' }}
            </button>
            
            @if (successMessage()) {
              <p class="text-[#0e6c4a] text-sm mt-3 font-semibold">{{ successMessage() }}</p>
            }
          </form>
        }
      </div>

      <div class="bg-white rounded-xl border border-[#c1c8c2]/50 p-8 mb-8 text-center bg-[#f8f9fa]">
        <span class="material-symbols-outlined text-4xl text-[#1b4332] mb-4">view_carousel</span>
        <h2 class="text-xl font-semibold text-[#012d1d] mb-2">Looking for Hero Banners?</h2>
        <p class="text-[#414844] mb-6">
          Large image carousels are managed in the Marketing section.
        </p>
        <a routerLink="/admin/marketing/banners"
           class="inline-flex items-center gap-2 border border-[#012d1d] text-[#012d1d] px-6 py-3 rounded text-sm font-bold uppercase hover:bg-[#edeeef] transition-colors">
          Go to Hero Banners <span class="material-symbols-outlined text-[18px]">arrow_forward</span>
        </a>
      </div>
    </div>
  `,
})
export class AdminSettingsComponent implements OnInit {
  private readonly meta = inject(MetaService);
  private readonly announcementService = inject(AnnouncementService);
  
  protected announcement: Partial<Announcement> = { text: '', link: '', active: true };
  protected loading = signal(true);
  protected saving = signal(false);
  protected successMessage = signal('');

  ngOnInit(): void {
    this.meta.set({ title: 'Settings | Admin' });
    this.announcementService.getAnnouncement().subscribe({
      next: (res) => {
        if (res && res._id) {
          this.announcement = { ...res };
        } else if (res && res.text) {
          this.announcement = { text: res.text, link: res.link || '', active: res.active !== false };
        }
        this.loading.set(false);
      },
      error: () => this.loading.set(false)
    });
  }

  saveAnnouncement() {
    if (!this.announcement.text) return;
    this.saving.set(true);
    this.successMessage.set('');
    
    this.announcementService.updateAnnouncement(this.announcement).subscribe({
      next: (res) => {
        this.announcement = { ...res };
        this.saving.set(false);
        this.successMessage.set('Announcement updated successfully!');
        setTimeout(() => this.successMessage.set(''), 3000);
      },
      error: () => {
        this.saving.set(false);
      }
    });
  }
}
