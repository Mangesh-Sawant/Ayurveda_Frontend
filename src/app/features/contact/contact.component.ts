import { Component, OnInit, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MetaService } from '../../core/services/meta.service';
import { ApiService } from '../../core/services/api.service';
import { ContactService } from '../../core/services/contact.service';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [FormsModule],
  template: `
    <div class="container-max py-16">
      <div class="text-center mb-12">
        <span class="text-xs font-bold text-[#0e6c4a] uppercase tracking-widest">Get in Touch</span>
        <h1 class="text-headline-lg text-[#012d1d] mt-3">Contact Us</h1>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-4xl mx-auto">
        <!-- Info -->
        <div class="flex flex-col gap-8">
          @for (item of contactInfo; track item.icon) {
            <div class="flex gap-4">
              <div class="w-12 h-12 rounded-full bg-[#1b4332] flex items-center justify-center shrink-0">
                <span class="material-symbols-outlined text-[#86af99] text-[20px]">{{ item.icon }}</span>
              </div>
              <div>
                <h3 class="font-semibold text-[#012d1d] text-sm mb-1">{{ item.label }}</h3>
                <p class="text-[#414844] text-sm">{{ item.value }}</p>
              </div>
            </div>
          }
        </div>

        <!-- Form -->
        <div class="bg-white rounded-2xl border border-[#c1c8c2]/50 p-8">
          @if (sent()) {
            <div class="text-center py-8">
              <span class="material-symbols-outlined text-5xl text-[#0e6c4a] block mb-4">task_alt</span>
              <h2 class="font-semibold text-[#012d1d] mb-2">Message Sent!</h2>
              <p class="text-sm text-[#414844]">We'll get back to you within 24 hours.</p>
            </div>
          } @else {
            <form (ngSubmit)="send()" class="flex flex-col gap-5">
              <div class="grid grid-cols-2 gap-4">
                <div class="flex flex-col gap-1.5">
                  <label class="text-xs font-bold text-[#012d1d] uppercase tracking-wide">Name</label>
                  <input type="text" [(ngModel)]="form.name" name="name" required
                         class="border border-[#c1c8c2] rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#012d1d]" />
                </div>
                <div class="flex flex-col gap-1.5">
                  <label class="text-xs font-bold text-[#012d1d] uppercase tracking-wide">Email</label>
                  <input type="email" [(ngModel)]="form.email" name="email" required
                         class="border border-[#c1c8c2] rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#012d1d]" />
                </div>
              </div>
              <div class="flex flex-col gap-1.5">
                <label class="text-xs font-bold text-[#012d1d] uppercase tracking-wide">Subject</label>
                <input type="text" [(ngModel)]="form.subject" name="subject"
                       class="border border-[#c1c8c2] rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#012d1d]" />
              </div>
              <div class="flex flex-col gap-1.5">
                <label class="text-xs font-bold text-[#012d1d] uppercase tracking-wide">Message</label>
                <textarea [(ngModel)]="form.message" name="message" rows="5" required
                          class="border border-[#c1c8c2] rounded-lg px-4 py-3 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-[#012d1d]"></textarea>
              </div>
              <button type="submit" [disabled]="loading()"
                      class="bg-[#012d1d] text-white py-3 rounded-lg font-bold text-sm uppercase hover:bg-[#1b4332] disabled:opacity-60 transition-colors soft-shadow">
                @if (loading()) { Sending... } @else { Send Message }
              </button>
            </form>
          }
        </div>
      </div>
    </div>
  `,
})
export class ContactComponent implements OnInit {
  private readonly meta = inject(MetaService);
  private readonly contactService = inject(ContactService);
  protected readonly loading = signal(false);
  protected readonly sent = signal(false);
  protected form = { name: '', email: '', subject: '', message: '' };

  protected readonly contactInfo = [
    { icon: 'location_on', label: 'Address', value: '123 Botanical Heritage Lane, Mumbai, India 400001' },
    { icon: 'mail',        label: 'Email',   value: 'hello@ayurveda.in' },
    { icon: 'call',        label: 'Phone',   value: '+91 98765 43210' },
    { icon: 'schedule',    label: 'Hours',   value: 'Mon–Sat, 9:00 AM – 6:00 PM IST' },
  ];

  ngOnInit(): void {
    this.meta.set({ title: 'Contact Us', description: 'Get in touch with the Ayurveda team for support, queries, or wellness advice.' });
  }

  protected send(): void {
    if (!this.form.name || !this.form.email || !this.form.subject || !this.form.message) return;
    
    this.loading.set(true);
    this.contactService.submitMessage(this.form).subscribe({
      next: () => {
        this.sent.set(true);
        this.loading.set(false);
      },
      error: () => {
        this.loading.set(false);
        // Error handling could go here
      }
    });
  }
}
