import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-star-rating',
  standalone: true,
  template: `
    <div class="flex items-center gap-0.5">
      @for (i of [1,2,3,4,5]; track i) {
        @if (i <= fullStars) {
          <span class="material-symbols-outlined text-[#0e6c4a] icon-fill" [style.fontSize.px]="size">star</span>
        } @else if (i === fullStars + 1 && hasHalf) {
          <span class="material-symbols-outlined text-[#0e6c4a] icon-fill" [style.fontSize.px]="size">star_half</span>
        } @else {
          <span class="material-symbols-outlined text-[#c1c8c2]" [style.fontSize.px]="size">star</span>
        }
      }
      @if (showCount && count > 0) {
        <span class="text-[#414844] ml-1" [style.fontSize.px]="size - 2">({{ count }})</span>
      }
    </div>
  `,
})
export class StarRatingComponent {
  @Input() rating = 4.5;
  @Input() count = 0;
  @Input() showCount = true;
  @Input() size = 16;

  get fullStars(): number { return Math.floor(this.rating); }
  get hasHalf(): boolean { return this.rating % 1 >= 0.5; }
}
