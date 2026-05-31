import { Component, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MetaService } from '../../../core/services/meta.service';

@Component({
  selector: 'app-admin-marketing',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="p-8">
      <h1 class="text-headline-lg text-[#012d1d] mb-8">Marketing Settings</h1>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl">
        @for (card of cards; track card.title) {
          <div class="bg-white rounded-xl border border-[#c1c8c2]/50 p-6">
            <div class="w-12 h-12 rounded-xl bg-[#1b4332] flex items-center justify-center mb-4">
              <span class="material-symbols-outlined text-[#86af99]">{{ card.icon }}</span>
            </div>
            <h2 class="font-semibold text-[#012d1d] mb-2">{{ card.title }}</h2>
            <p class="text-sm text-[#414844] mb-4">{{ card.desc }}</p>
            @if (card.link) {
              <a [routerLink]="card.link" class="text-sm font-bold text-[#0e6c4a] hover:underline flex items-center gap-1 inline-flex cursor-pointer">
                Configure <span class="material-symbols-outlined text-[16px]">arrow_forward</span>
              </a>
            } @else {
              <button class="text-sm font-bold text-[#0e6c4a] hover:underline flex items-center gap-1">
                Configure <span class="material-symbols-outlined text-[16px]">arrow_forward</span>
              </button>
            }
          </div>
        }
      </div>
    </div>
  `,
})
export class AdminMarketingComponent implements OnInit {
  private readonly meta = inject(MetaService);

  protected readonly cards = [
    { icon: 'mail',       title: 'Email Campaigns', desc: 'Set up automated newsletters and promotional emails.' },
    { icon: 'sell',       title: 'Discount Codes',  desc: 'Create and manage coupon codes for your customers.' },
    { icon: 'view_carousel', title: 'Hero Banners',    desc: 'Manage the carousel slides on the home page.', link: '/admin/marketing/banners' },
    { icon: 'analytics',  title: 'Analytics',       desc: 'Track campaign performance and conversion rates.' },
  ];

  ngOnInit(): void {
    this.meta.set({ title: 'Marketing | Admin' });
  }
}
