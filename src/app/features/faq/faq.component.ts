import { Component, OnInit, inject, signal } from '@angular/core';
import { MetaService } from '../../core/services/meta.service';

interface FAQ { question: string; answer: string; open: boolean; }

@Component({
  selector: 'app-faq',
  standalone: true,
  template: `
    <section class="py-16 bg-[#f3f4f5]">
      <div class="container-max">
        <div class="text-center mb-12">
          <span class="text-xs font-bold text-[#0e6c4a] uppercase tracking-widest">Help Center</span>
          <h1 class="text-headline-lg text-[#012d1d] mt-3 mb-4">Frequently Asked Questions</h1>
          <p class="text-body-md text-[#414844] max-w-xl mx-auto">
            Everything you need to know about our Ayurvedic products, orders, and returns.
          </p>
        </div>

        <div class="max-w-2xl mx-auto space-y-3">
          @for (faq of faqs; track faq.question) {
            <div class="bg-white rounded-xl border border-[#c1c8c2]/50 overflow-hidden">
              <button (click)="faq.open = !faq.open"
                      class="w-full flex items-center justify-between p-6 text-left hover:bg-[#f3f4f5] transition-colors">
                <span class="font-semibold text-[#012d1d] text-sm pr-4">{{ faq.question }}</span>
                <span class="material-symbols-outlined text-[#717973] shrink-0 transition-transform duration-200"
                      [style.transform]="faq.open ? 'rotate(180deg)' : 'rotate(0)'">
                  expand_more
                </span>
              </button>
              @if (faq.open) {
                <div class="px-6 pb-6 text-sm text-[#414844] leading-relaxed animate-fade-in-up border-t border-[#c1c8c2]/30 pt-4">
                  {{ faq.answer }}
                </div>
              }
            </div>
          }
        </div>

        <div class="mt-16 bg-[#012d1d] text-white rounded-2xl p-10 text-center max-w-2xl mx-auto">
          <span class="material-symbols-outlined text-4xl text-[#a0f4c8] block mb-4">support_agent</span>
          <h2 class="text-xl font-semibold mb-3">Still have questions?</h2>
          <p class="text-white/80 text-sm mb-6">Our wellness experts are here to help you 7 days a week.</p>
          <a href="/contact"
             class="inline-block bg-[#550009] text-white px-8 py-3 rounded font-bold text-sm uppercase hover:bg-[#7e0013] transition-colors">
            Contact Support
          </a>
        </div>
      </div>
    </section>
  `,
})
export class FaqComponent implements OnInit {
  private readonly meta = inject(MetaService);

  protected readonly faqs: FAQ[] = [
    { question: 'Are your products 100% natural?', answer: 'Yes. All our formulations are made with pure, ethically sourced botanicals. We never use artificial additives, colors, or preservatives. Every ingredient is thoroughly tested for purity and potency.', open: true },
    { question: 'How do I know which product is right for me?', answer: 'Our product descriptions include detailed information about each formula\'s benefits and usage. You can also reach out to our wellness consultants via the Contact Us page for personalized guidance.', open: false },
    { question: 'What are your shipping timelines?', answer: 'We process orders within 1-2 business days. Standard delivery takes 3-5 business days across India. Express shipping (1-2 days) is available for select pin codes. Free shipping on orders above ₹999.', open: false },
    { question: 'What is your return policy?', answer: 'We offer a 30-day hassle-free return policy for unopened products. If you\'re unsatisfied for any reason, contact our team and we\'ll arrange a pickup and full refund within 7-10 business days.', open: false },
    { question: 'Are your products certified?', answer: 'Yes. All our products are manufactured in GMP-certified facilities and have received appropriate regulatory approvals. We also undergo third-party quality testing for every batch.', open: false },
    { question: 'Can I take these products alongside my medication?', answer: 'We always recommend consulting with your healthcare provider before adding any supplement to your routine, especially if you are on prescription medication or have an existing medical condition.', open: false },
  ];

  ngOnInit(): void {
    this.meta.set({ title: 'FAQ — Help Center', description: 'Answers to your most common questions about Ayurveda products, shipping, and returns.' });
  }
}
