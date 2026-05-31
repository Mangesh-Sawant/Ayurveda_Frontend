import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-pagination',
  standalone: true,
  template: `
    <div class="flex items-center justify-between mt-8">
      <p class="text-sm text-[#414844]">
        Showing {{ (page - 1) * pageSize + 1 }}–{{ endItem() }} of {{ total }} results
      </p>
      <div class="flex items-center gap-1">
        <button [disabled]="page <= 1"
                (click)="pageChange.emit(page - 1)"
                class="w-9 h-9 rounded flex items-center justify-center text-[#012d1d]
                       disabled:opacity-40 disabled:cursor-not-allowed hover:bg-[#edeeef] transition-colors">
          <span class="material-symbols-outlined text-[20px]">chevron_left</span>
        </button>

        @for (p of pages; track p) {
          <button (click)="pageChange.emit(p)"
                  [class.bg-[#012d1d]]="p === page"
                  [class.text-white]="p === page"
                  [class.text-[#012d1d]]="p !== page"
                  class="w-9 h-9 rounded flex items-center justify-center text-sm font-semibold
                         hover:bg-[#edeeef] transition-colors">
            {{ p }}
          </button>
        }

        <button [disabled]="page >= totalPages"
                (click)="pageChange.emit(page + 1)"
                class="w-9 h-9 rounded flex items-center justify-center text-[#012d1d]
                       disabled:opacity-40 disabled:cursor-not-allowed hover:bg-[#edeeef] transition-colors">
          <span class="material-symbols-outlined text-[20px]">chevron_right</span>
        </button>
      </div>
    </div>
  `,
})
export class PaginationComponent {
  @Input() page = 1;
  @Input() pageSize = 12;
  @Input() total = 0;
  @Output() pageChange = new EventEmitter<number>();

  get totalPages(): number { return Math.ceil(this.total / this.pageSize); }
  endItem(): number { return Math.min(this.page * this.pageSize, this.total); }

  get pages(): number[] {
    const tp = this.totalPages;
    if (tp <= 7) return Array.from({ length: tp }, (_, i) => i + 1);
    const pages: number[] = [];
    for (let i = Math.max(1, this.page - 2); i <= Math.min(tp, this.page + 2); i++) pages.push(i);
    return pages;
  }
}
