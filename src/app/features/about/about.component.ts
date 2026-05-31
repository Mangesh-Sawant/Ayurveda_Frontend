import { Component, OnInit, inject } from '@angular/core';
import { MetaService } from '../../core/services/meta.service';

@Component({
  selector: 'app-about',
  standalone: true,
  template: `
    <!-- Hero -->
    <section class="relative py-24 bg-[#012d1d] text-white overflow-hidden">
      <div class="absolute inset-0 opacity-10">
        <img src="https://images.unsplash.com/photo-1540420773420-3366772f4999?w=1600&q=80"
             alt="" class="w-full h-full object-cover" />
      </div>
      <div class="container-max relative z-10 text-center">
        <span class="text-xs font-bold text-[#a0f4c8] uppercase tracking-widest">Our Story</span>
        <h1 class="text-display-lg mt-4 mb-6">Ayurveda</h1>
        <p class="text-body-lg text-white/80 max-w-2xl mx-auto">
          Rooted in 5,000 years of Ayurvedic wisdom, brought to life through modern science and clinical precision.
        </p>
      </div>
    </section>

    <!-- Mission -->
    <section class="py-20 container-max">
      <div class="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        <div>
          <h2 class="text-headline-lg text-[#012d1d] mb-6">Our Mission</h2>
          <p class="text-body-lg text-[#414844] mb-6">
            At Ayurveda, we believe that optimal health is achieved when ancient knowledge meets rigorous modern science. Our mission is to make authentic Ayurvedic remedies accessible, trustworthy, and effective for everyone.
          </p>
          <p class="text-body-md text-[#414844]">
            Every formula we create undergoes extensive testing to ensure safety, potency, and purity — because your health deserves nothing less.
          </p>
        </div>
        <div class="rounded-2xl overflow-hidden aspect-square">
          <img src="https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600&q=80"
               alt="Ayurvedic herbs" class="w-full h-full object-cover" />
        </div>
      </div>
    </section>

    <!-- Values -->
    <section class="py-20 bg-[#f3f4f5]">
      <div class="container-max">
        <h2 class="text-headline-lg text-[#012d1d] text-center mb-12">Our Values</h2>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          @for (value of values; track value.icon) {
            <div class="bg-white rounded-xl p-6 border border-[#c1c8c2]/50 text-center hover:shadow-md transition-all">
              <div class="w-14 h-14 rounded-full bg-[#1b4332] flex items-center justify-center mx-auto mb-4">
                <span class="material-symbols-outlined text-[#86af99] text-[24px]">{{ value.icon }}</span>
              </div>
              <h3 class="font-semibold text-[#012d1d] mb-2">{{ value.title }}</h3>
              <p class="text-sm text-[#414844]">{{ value.desc }}</p>
            </div>
          }
        </div>
      </div>
    </section>

    <!-- Team -->
    <section class="py-20 container-max text-center">
      <h2 class="text-headline-lg text-[#012d1d] mb-4">Trusted by Thousands</h2>
      <p class="text-body-lg text-[#414844] max-w-2xl mx-auto">
        Join over 50,000 customers across India who have experienced the transformative power of authentic Ayurvedic care.
      </p>
      <div class="grid grid-cols-2 md:grid-cols-4 gap-8 mt-12">
        @for (stat of stats; track stat.label) {
          <div class="text-center">
            <p class="text-4xl font-bold text-[#012d1d]" style="font-family:'Noto Serif',Georgia,serif">{{ stat.value }}</p>
            <p class="text-sm text-[#414844] mt-1">{{ stat.label }}</p>
          </div>
        }
      </div>
    </section>
  `,
})
export class AboutComponent implements OnInit {
  private readonly meta = inject(MetaService);

  protected readonly values = [
    { icon: 'eco',       title: 'Pure & Natural',     desc: 'Only the finest botanicals, sourced ethically.' },
    { icon: 'science',   title: 'Science-Backed',     desc: 'Every formula validated through modern research.' },
    { icon: 'diversity_3', title: 'Community First', desc: 'Built for and by wellness communities.' },
    { icon: 'verified',  title: 'Quality Assured',   desc: 'Rigorous testing at every production stage.' },
  ];

  protected readonly stats = [
    { value: '50K+',  label: 'Happy Customers' },
    { value: '200+',  label: 'Formulations' },
    { value: '15+',   label: 'Years of Research' },
    { value: '98%',   label: 'Satisfaction Rate' },
  ];

  ngOnInit(): void {
    this.meta.set({
      title: 'About Us — Ayurveda',
      description: 'Learn about Ayurveda\'s mission to bridge ancient wisdom with modern science for better health.',
      keywords: 'about ayurveda, herbal brand, wellness mission',
    });
  }
}
