import { Component } from '@angular/core';

@Component({
  selector: 'app-spinner',
  standalone: true,
  template: `
    <div class="flex items-center justify-center p-8">
      <div class="grid grid-cols-2 gap-1.5 w-10 h-10">
        <div class="bg-[#012d1d] animate-pulse rounded-sm" style="animation-delay: 0s"></div>
        <div class="bg-[#012d1d] animate-pulse rounded-sm" style="animation-delay: 0.15s"></div>
        <div class="bg-[#012d1d] animate-pulse rounded-sm" style="animation-delay: 0.45s"></div>
        <div class="bg-[#012d1d] animate-pulse rounded-sm" style="animation-delay: 0.3s"></div>
      </div>
    </div>
  `,
})
export class SpinnerComponent {}
