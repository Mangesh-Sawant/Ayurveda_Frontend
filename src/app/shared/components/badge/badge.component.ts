import { Component, Input } from '@angular/core';

export type BadgeVariant = 'success' | 'warning' | 'error' | 'info' | 'neutral';

@Component({
  selector: 'app-badge',
  standalone: true,
  template: `
    <span [class]="classes" class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider">
      <ng-content />
    </span>
  `,
})
export class BadgeComponent {
  @Input() variant: BadgeVariant = 'neutral';

  get classes(): string {
    const map: Record<BadgeVariant, string> = {
      success: 'bg-[#a0f4c8] text-[#002113]',
      warning: 'bg-[#ffdad7] text-[#410005]',
      error:   'bg-[#ffdad6] text-[#93000a]',
      info:    'bg-[#c1ecd4] text-[#002114]',
      neutral: 'bg-[#e1e3e4] text-[#414844]',
    };
    return map[this.variant];
  }
}
