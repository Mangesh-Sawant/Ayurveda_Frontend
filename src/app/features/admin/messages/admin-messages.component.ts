import { Component, OnInit, inject, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { ContactService, ContactMessage } from '../../../core/services/contact.service';
import { SpinnerComponent } from '../../../shared/components/spinner/spinner.component';

@Component({
  selector: 'app-admin-messages',
  standalone: true,
  imports: [DatePipe, SpinnerComponent],
  template: `
    <div class="p-6 md:p-8 max-w-7xl mx-auto">
      <div class="flex justify-between items-end mb-8">
        <div>
          <h1 class="text-2xl font-bold text-[#012d1d] mb-1">Messages</h1>
          <p class="text-sm text-[#414844]">Manage customer inquiries and contact form submissions.</p>
        </div>
      </div>

      @if (loading()) {
        <app-spinner />
      } @else if (messages().length === 0) {
        <div class="bg-white rounded-xl border border-[#c1c8c2]/50 p-12 text-center">
          <span class="material-symbols-outlined text-4xl text-[#c1c8c2] mb-3">mark_email_read</span>
          <p class="text-[#414844] font-medium">No messages found.</p>
        </div>
      } @else {
        <div class="bg-white rounded-xl border border-[#c1c8c2]/50 overflow-hidden">
          <div class="overflow-x-auto">
            <table class="w-full text-left border-collapse">
              <thead>
                <tr class="bg-[#f8f9fa] border-b border-[#c1c8c2]/50 text-xs font-bold text-[#012d1d] uppercase tracking-wider">
                  <th class="p-4 whitespace-nowrap">Date</th>
                  <th class="p-4 whitespace-nowrap">Name</th>
                  <th class="p-4 whitespace-nowrap">Email</th>
                  <th class="p-4 whitespace-nowrap">Subject</th>
                  <th class="p-4 min-w-[300px]">Message</th>
                  <th class="p-4 whitespace-nowrap">Actions</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-[#c1c8c2]/30">
                @for (msg of messages(); track msg._id) {
                  <tr class="hover:bg-[#f8f9fa]/50 transition-colors">
                    <td class="p-4 text-sm text-[#414844] whitespace-nowrap">
                      {{ msg.createdAt | date:'MMM d, y, h:mm a' }}
                    </td>
                    <td class="p-4 text-sm font-medium text-[#012d1d] whitespace-nowrap">
                      {{ msg.name }}
                    </td>
                    <td class="p-4 text-sm text-[#414844] whitespace-nowrap">
                      {{ msg.email }}
                    </td>
                    <td class="p-4 text-sm font-medium text-[#012d1d] whitespace-nowrap">
                      {{ msg.subject }}
                    </td>
                    <td class="p-4 text-sm text-[#414844]">
                      {{ msg.message }}
                    </td>
                    <td class="p-4 whitespace-nowrap">
                      <a [href]="'mailto:' + msg.email + '?subject=Re: ' + msg.subject" 
                         class="inline-flex items-center justify-center p-2 rounded-full bg-[#e8f5e9] text-[#0e6c4a] hover:bg-[#c8e6c9] transition-colors"
                         title="Reply to email">
                        <span class="material-symbols-outlined text-[20px]">mail</span>
                      </a>
                    </td>
                  </tr>
                }
              </tbody>
            </table>
          </div>
        </div>
      }
    </div>
  `
})
export class AdminMessagesComponent implements OnInit {
  private readonly contactService = inject(ContactService);
  protected readonly messages = signal<ContactMessage[]>([]);
  protected readonly loading = signal(true);

  ngOnInit(): void {
    this.contactService.getMessages().subscribe({
      next: (res) => {
        this.messages.set(res);
        this.loading.set(false);
      },
      error: () => {
        this.loading.set(false);
      }
    });
  }
}
