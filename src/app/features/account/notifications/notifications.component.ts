import { Component, OnInit, inject, signal } from '@angular/core';
import { MetaService } from '../../../core/services/meta.service';
import { NotificationService, Notification } from '../../../core/services/notification.service';
import { SpinnerComponent } from '../../../shared/components/spinner/spinner.component';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-notifications',
  standalone: true,
  imports: [SpinnerComponent, DatePipe],
  template: `
    <div class="container-max py-12">
      <div class="flex items-center justify-between mb-8">
        <h1 class="text-headline-lg text-[#012d1d]">Notifications</h1>
        @if (notifications().length > 0) {
          <button (click)="markAll()"
                  class="text-sm text-[#0e6c4a] font-semibold hover:underline">
            Mark all as read
          </button>
        }
      </div>

      @if (loading()) {
        <app-spinner />
      } @else if (notifications().length === 0) {
        <div class="text-center py-24">
          <span class="material-symbols-outlined text-6xl text-[#c1c8c2] block mb-4">notifications_none</span>
          <p class="text-[#414844] font-semibold">No notifications yet</p>
        </div>
      } @else {
        <div class="space-y-3">
          @for (n of notifications(); track n._id) {
            <div (click)="markRead(n)"
                 [class.bg-[#c1ecd4]/30]="!n.read"
                 class="bg-white rounded-xl border border-[#c1c8c2]/50 p-5 flex gap-4 cursor-pointer hover:shadow-sm transition-all">
              <div class="w-10 h-10 rounded-full shrink-0 flex items-center justify-center"
                   [class.bg-[#1b4332]]="!n.read"
                   [class.bg-[#edeeef]]="n.read">
                <span class="material-symbols-outlined text-[18px]"
                      [class.text-[#86af99]]="!n.read"
                      [class.text-[#717973]]="n.read">
                  notifications
                </span>
              </div>
              <div class="flex-1">
                <p class="font-semibold text-[#012d1d] text-sm" [class.font-bold]="!n.read">{{ n.title }}</p>
                <p class="text-xs text-[#414844] mt-0.5">{{ n.message }}</p>
                <p class="text-xs text-[#717973] mt-1">{{ n.createdAt | date:'medium' }}</p>
              </div>
              @if (!n.read) {
                <div class="w-2.5 h-2.5 rounded-full bg-[#012d1d] mt-1.5 shrink-0"></div>
              }
            </div>
          }
        </div>
      }
    </div>
  `,
})
export class NotificationsComponent implements OnInit {
  private readonly meta = inject(MetaService);
  private readonly notifService = inject(NotificationService);
  protected readonly notifications = signal<Notification[]>([]);
  protected readonly loading = signal(true);

  ngOnInit(): void {
    this.meta.set({ title: 'Notifications', description: 'Your Ayurveda notifications.' });
    this.notifService.getNotifications().subscribe({
      next: n => { this.notifications.set(n); this.loading.set(false); },
      error: () => this.loading.set(false),
    });
  }

  protected markRead(n: Notification): void {
    if (n.read) return;
    this.notifService.markAsRead(n._id).subscribe(() => {
      this.notifications.update(list => list.map(item => item._id === n._id ? { ...item, read: true } : item));
    });
  }

  protected markAll(): void {
    this.notifService.markAllAsRead().subscribe(() => {
      this.notifications.update(list => list.map(n => ({ ...n, read: true })));
    });
  }
}
