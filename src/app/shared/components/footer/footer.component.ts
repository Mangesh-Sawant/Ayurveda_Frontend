import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterLink],
  template: `
    <footer class="bg-[#f3f4f5] border-t border-[#c1c8c2] mt-auto">
      <div class="container-max py-12 grid grid-cols-1 md:grid-cols-4 gap-6">
        <!-- Brand -->
        <div class="flex flex-col gap-4">
          <span class="text-[#012d1d] text-2xl font-bold" style="font-family:'Noto Serif',Georgia,serif">Ayurveda</span>
          <p class="text-[#414844] text-sm leading-relaxed max-w-xs">
            Bridging the gap between ancient botanical wisdom and modern clinical precision for a healthier tomorrow.
          </p>
          <div class="flex gap-3">
            <a href="mailto:hello@ayurveda.com" class="text-[#414844] hover:text-[#012d1d] transition-colors p-1.5 rounded-full hover:bg-[#edeeef]" aria-label="Email">
              <span class="material-symbols-outlined text-[20px]">mail</span>
            </a>
            <a href="tel:+91" class="text-[#414844] hover:text-[#012d1d] transition-colors p-1.5 rounded-full hover:bg-[#edeeef]" aria-label="Phone">
              <span class="material-symbols-outlined text-[20px]">call</span>
            </a>
          </div>
        </div>

        <!-- Shop -->
        <div class="flex flex-col gap-3">
          <h4 class="text-[#012d1d] text-xs font-bold uppercase tracking-wider">Shop</h4>
          <a routerLink="/products" class="text-[#414844] text-sm hover:text-[#012d1d] transition-colors">All Products</a>
          <a routerLink="/products" [queryParams]="{category:'digestive'}" class="text-[#414844] text-sm hover:text-[#012d1d] transition-colors">Digestive Wellness</a>
          <a routerLink="/products" [queryParams]="{category:'weight'}" class="text-[#414844] text-sm hover:text-[#012d1d] transition-colors">Weight Management</a>
          <a routerLink="/products" [queryParams]="{category:'skin'}" class="text-[#414844] text-sm hover:text-[#012d1d] transition-colors">Skin &amp; Hair</a>
        </div>

        <!-- Company -->
        <div class="flex flex-col gap-3">
          <h4 class="text-[#012d1d] text-xs font-bold uppercase tracking-wider">Company</h4>
          <a routerLink="/about" class="text-[#414844] text-sm hover:text-[#012d1d] transition-colors">About Us</a>
          <a routerLink="/contact" class="text-[#414844] text-sm hover:text-[#012d1d] transition-colors">Contact Us</a>
          <a routerLink="/faq" class="text-[#414844] text-sm hover:text-[#012d1d] transition-colors">FAQ</a>
        </div>

        <!-- Legal -->
        <div class="flex flex-col gap-3">
          <h4 class="text-[#012d1d] text-xs font-bold uppercase tracking-wider">Legal</h4>
          <a routerLink="/" class="text-[#414844] text-sm hover:text-[#012d1d] transition-colors underline underline-offset-4">Privacy Policy</a>
          <a routerLink="/" class="text-[#414844] text-sm hover:text-[#012d1d] transition-colors underline underline-offset-4">Terms of Service</a>
          <a routerLink="/" class="text-[#414844] text-sm hover:text-[#012d1d] transition-colors underline underline-offset-4">Shipping Policy</a>
          <a routerLink="/" class="text-[#414844] text-sm hover:text-[#012d1d] transition-colors underline underline-offset-4">Refund Policy</a>
        </div>
      </div>

      <!-- Bottom Bar -->
      <div class="border-t border-[#c1c8c2]/50 py-5 text-center">
        <p class="text-[#414844] text-xs">© {{ year }} Ayurveda — The Ayurveda People. All rights reserved.</p>
      </div>
    </footer>
  `,
})
export class FooterComponent {
  protected readonly year = new Date().getFullYear();
}
