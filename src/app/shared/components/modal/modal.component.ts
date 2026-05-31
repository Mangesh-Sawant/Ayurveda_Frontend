import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-modal',
  standalone: true,
  template: `
    @if (open) {
      <div class="fixed inset-0 z-[100] flex items-center justify-center p-4"
           (click)="overlayClick($event)">
        <!-- Backdrop -->
        <div class="absolute inset-0 bg-black/40 backdrop-blur-sm" aria-hidden="true"></div>

        <!-- Dialog -->
        <div class="relative bg-white rounded-xl shadow-2xl w-full max-w-md animate-fade-in-up overflow-hidden"
             role="dialog" [attr.aria-label]="title">
          <!-- Header -->
          @if (title) {
            <div class="flex items-center justify-between p-6 border-b border-[#c1c8c2]">
              <h2 class="text-xl font-semibold text-[#012d1d]" style="font-family:'Noto Serif',Georgia,serif">{{ title }}</h2>
              <button (click)="closeChange.emit(false)"
                      class="text-[#414844] hover:text-[#012d1d] p-1 rounded-full hover:bg-[#edeeef] transition-colors"
                      aria-label="Close">
                <span class="material-symbols-outlined">close</span>
              </button>
            </div>
          }

          <!-- Content -->
          <div class="p-6">
            <ng-content />
          </div>
        </div>
      </div>
    }
  `,
})
export class ModalComponent {
  @Input() open = false;
  @Input() title = '';
  @Output() closeChange = new EventEmitter<boolean>();

  protected overlayClick(event: MouseEvent): void {
    if ((event.target as HTMLElement).classList.contains('fixed')) {
      this.closeChange.emit(false);
    }
  }
}
