import { Component, computed, inject, signal, OnInit, OnDestroy } from '@angular/core';
import { RouterLink, RouterLinkActive, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Subject, Subscription, of } from 'rxjs';
import { debounceTime, distinctUntilChanged, switchMap, catchError } from 'rxjs/operators';
import { AuthService } from '../../../core/services/auth.service';
import { CartService } from '../../../core/services/cart.service';
import { AnnouncementService, Announcement } from '../../../core/services/announcement.service';
import { ProductService, Product } from '../../../core/services/product.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, CommonModule, FormsModule],
  template: `
    <!-- Announcement Banner -->
    @if (announcement()?.active && announcement()?.text) {
      <div class="bg-[#550009] text-white text-center py-2 px-4 text-xs font-bold uppercase tracking-widest relative z-50">
        @if (announcement()?.link) {
          <a [href]="announcement()?.link" target="_blank" rel="noopener noreferrer" class="hover:underline">
            {{ announcement()?.text }}
          </a>
        } @else {
          {{ announcement()?.text }}
        }
      </div>
    }

    <!-- Top Nav -->
    <header class="bg-white border-b border-[#c1c8c2] sticky top-0 z-50 relative">
      <div class="container-max flex justify-between items-center h-20">
        <!-- Logo -->
        <a routerLink="/" class="text-[#012d1d] text-2xl font-bold" style="font-family:'Noto Serif',Georgia,serif">Ayurveda</a>

        <!-- Desktop Nav (Hidden when search is open) -->
        <nav class="hidden md:flex items-center gap-8 transition-opacity duration-200" [ngClass]="searchOpen() ? 'opacity-0 pointer-events-none' : 'opacity-100'">
          <a routerLink="/" routerLinkActive="!text-[#012d1d] !font-bold border-b-2 border-[#012d1d] pb-1"
             [routerLinkActiveOptions]="{exact:true}"
             class="text-[#414844] hover:text-[#012d1d] text-sm font-semibold tracking-wide transition-colors duration-200">Home</a>
          <a routerLink="/products" routerLinkActive="!text-[#012d1d] !font-bold border-b-2 border-[#012d1d] pb-1"
             class="text-[#414844] hover:text-[#012d1d] text-sm font-semibold tracking-wide transition-colors duration-200">Products</a>
          <a routerLink="/contact" routerLinkActive="!text-[#012d1d] !font-bold border-b-2 border-[#012d1d] pb-1"
             class="text-[#414844] hover:text-[#012d1d] text-sm font-semibold tracking-wide transition-colors duration-200">Contact us</a>
          <a routerLink="/about" routerLinkActive="!text-[#012d1d] !font-bold border-b-2 border-[#012d1d] pb-1"
             class="text-[#414844] hover:text-[#012d1d] text-sm font-semibold tracking-wide transition-colors duration-200">About us</a>
          <a routerLink="/faq" routerLinkActive="!text-[#012d1d] !font-bold border-b-2 border-[#012d1d] pb-1"
             class="text-[#414844] hover:text-[#012d1d] text-sm font-semibold tracking-wide transition-colors duration-200">FAQ</a>
        </nav>

        <!-- Search Overlay Input (Visible when searchOpen is true) -->
        <div class="absolute inset-y-0 left-1/2 -translate-x-1/2 flex items-center justify-center w-full max-w-2xl px-4 transition-all duration-300"
             [ngClass]="searchOpen() ? 'opacity-100 pointer-events-auto z-10' : 'opacity-0 pointer-events-none -z-10'">
          <div class="relative w-full flex items-center">
            <span class="material-symbols-outlined absolute left-4 text-[#717973]">search</span>
            <input type="text" 
                   #searchInput
                   [ngModel]="searchQuery()"
                   (ngModelChange)="onSearchInput($event)"
                   (keyup.escape)="closeSearch()"
                   placeholder="Search products, categories, or keywords..."
                   class="w-full bg-[#f8f9fa] border-none rounded-full py-3 pl-12 pr-12 text-sm focus:outline-none focus:ring-2 focus:ring-[#012d1d]" />
            @if (searchQuery()) {
              <button (click)="clearSearch()" class="absolute right-4 text-[#717973] hover:text-[#012d1d]">
                <span class="material-symbols-outlined text-[20px]">close</span>
              </button>
            }
          </div>

          <!-- Search Results Dropdown -->
          @if (searchOpen() && searchQuery()) {
            <div class="absolute top-full mt-2 w-full max-w-2xl bg-white border border-[#c1c8c2] rounded-xl shadow-xl overflow-hidden animate-fade-in-up">
              @if (isSearching()) {
                <div class="p-6 text-center text-[#717973] text-sm">Searching...</div>
              } @else if (searchResults().length === 0) {
                <div class="p-6 text-center text-[#717973] text-sm">No products found for "{{ searchQuery() }}"</div>
              } @else {
                <div class="p-2">
                  <h3 class="text-xs font-bold text-[#717973] uppercase tracking-wider px-4 py-2">Products</h3>
                  <div class="flex flex-col">
                    @for (product of searchResults(); track product._id) {
                      <a [routerLink]="['/products', product._id]" (click)="closeSearch()"
                         class="flex items-center gap-4 p-3 rounded-lg hover:bg-[#f8f9fa] transition-colors">
                        <img [src]="product.images[0]" [alt]="product.title" class="w-12 h-12 object-cover rounded bg-[#edeeef]">
                        <div class="flex-1 min-w-0">
                          <p class="text-sm font-semibold text-[#012d1d] truncate">{{ product.title }}</p>
                          <p class="text-xs text-[#414844] truncate">{{ product.category }}</p>
                        </div>
                        <p class="text-sm font-bold text-[#012d1d]">₹{{ product.price }}</p>
                      </a>
                    }
                  </div>
                  @if (totalSearchResults() > 5) {
                    <div class="p-2 mt-2 border-t border-[#c1c8c2]/50">
                      <a routerLink="/products" [queryParams]="{ search: searchQuery() }" (click)="closeSearch()"
                         class="block text-center text-sm font-semibold text-[#012d1d] hover:text-[#550009] py-2">
                        View all {{ totalSearchResults() }} results
                      </a>
                    </div>
                  }
                </div>
              }
            </div>
          }
        </div>

        <!-- Actions -->
        <div class="flex items-center gap-4 text-[#012d1d] relative z-20">
          <button (click)="toggleSearch()" class="hover:opacity-70 transition-opacity p-2 rounded-full hover:bg-[#edeeef]" aria-label="Search">
            <span class="material-symbols-outlined">{{ searchOpen() ? 'close' : 'search' }}</span>
          </button>

          @if (!searchOpen()) {
            @if (auth.isLoggedIn()) {
              <a routerLink="/account/profile" class="hover:opacity-70 transition-opacity p-2 rounded-full hover:bg-[#edeeef]" aria-label="Profile">
                <span class="material-symbols-outlined">person</span>
              </a>
            } @else {
              <a routerLink="/auth/login" class="ml-2 px-4 py-1.5 border border-[#012d1d] text-[#012d1d] text-xs font-bold uppercase rounded hover:bg-[#f8f9fa] transition-colors hidden sm:block">
                Login
              </a>
            }

            <a routerLink="/cart" class="hover:opacity-70 transition-opacity relative p-2 rounded-full hover:bg-[#edeeef]" aria-label="Cart">
              <span class="material-symbols-outlined">shopping_bag</span>
              @if (cartCount() > 0) {
                <span class="absolute -top-0.5 -right-0.5 bg-[#550009] text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center font-bold">
                  {{ cartCount() }}
                </span>
              }
            </a>

            @if (auth.isAdmin()) {
              <a routerLink="/admin" class="ml-2 px-3 py-1.5 bg-[#012d1d] text-white text-xs font-bold uppercase rounded hover:bg-[#1b4332] transition-colors hidden md:block">Admin</a>
            }
          }
        </div>

        <!-- Mobile Hamburger -->
        <button class="md:hidden p-2 rounded text-[#012d1d]" (click)="mobileOpen = !mobileOpen" aria-label="Toggle menu" [class.hidden]="searchOpen()">
          <span class="material-symbols-outlined">{{ mobileOpen ? 'close' : 'menu' }}</span>
        </button>
      </div>

      <!-- Mobile Menu -->
      @if (mobileOpen && !searchOpen()) {
        <nav class="md:hidden border-t border-[#c1c8c2] bg-white px-4 py-4 flex flex-col gap-4 shadow-lg absolute w-full left-0">
          <a routerLink="/" (click)="mobileOpen=false" class="text-[#012d1d] font-semibold text-sm">Home</a>
          <a routerLink="/products" (click)="mobileOpen=false" class="text-[#414844] font-semibold text-sm">Products</a>
          <a routerLink="/contact" (click)="mobileOpen=false" class="text-[#414844] font-semibold text-sm">Contact Us</a>
          <a routerLink="/about" (click)="mobileOpen=false" class="text-[#414844] font-semibold text-sm">About Us</a>
          <a routerLink="/faq" (click)="mobileOpen=false" class="text-[#414844] font-semibold text-sm">FAQ</a>
          @if (!auth.isLoggedIn()) {
            <a routerLink="/auth/login" (click)="mobileOpen=false" class="text-[#414844] font-semibold text-sm">Login</a>
          } @else {
            <button (click)="auth.logout(); mobileOpen=false" class="text-left text-[#ba1a1a] font-semibold text-sm">Logout</button>
          }
          @if (auth.isAdmin()) {
            <a routerLink="/admin" (click)="mobileOpen=false" class="text-[#012d1d] font-semibold text-sm">Admin Dashboard</a>
          }
        </nav>
      }
    </header>
  `,
})
export class NavbarComponent implements OnInit, OnDestroy {
  protected readonly auth = inject(AuthService);
  protected readonly cartService = inject(CartService);
  protected readonly announcementService = inject(AnnouncementService);
  protected readonly productService = inject(ProductService);
  private readonly router = inject(Router);
  
  protected mobileOpen = false;
  protected readonly cartCount = computed(() => this.cartService.itemCount());
  protected readonly announcement = signal<Announcement | null>(null);

  // Search state
  protected readonly searchOpen = signal(false);
  protected readonly searchQuery = signal('');
  protected readonly isSearching = signal(false);
  protected readonly searchResults = signal<Product[]>([]);
  protected readonly totalSearchResults = signal(0);
  
  private searchSubject = new Subject<string>();
  private searchSubscription?: Subscription;

  ngOnInit(): void {
    this.announcementService.getAnnouncement().subscribe({
      next: (res) => this.announcement.set(res)
    });

    // Debounce search input to avoid spamming the API
    this.searchSubscription = this.searchSubject.pipe(
      debounceTime(300),
      distinctUntilChanged(),
      switchMap((query) => {
        if (!query.trim()) {
          this.isSearching.set(false);
          this.searchResults.set([]);
          this.totalSearchResults.set(0);
          return of({ products: [], total: 0 });
        }
        this.isSearching.set(true);
        return this.productService.getProducts({ search: query, limit: 5 }).pipe(
          catchError(() => {
            return of({ products: [], total: 0 });
          })
        );
      })
    ).subscribe({
      next: (res: any) => {
        this.isSearching.set(false);
        if (res && res.products) {
          this.searchResults.set(res.products);
          this.totalSearchResults.set(res.total);
        } else {
          this.searchResults.set([]);
          this.totalSearchResults.set(0);
        }
      }
    });

    // Close search on route changes
    this.router.events.subscribe(() => {
      this.closeSearch();
    });
  }

  ngOnDestroy(): void {
    if (this.searchSubscription) {
      this.searchSubscription.unsubscribe();
    }
  }

  toggleSearch() {
    this.searchOpen.update(v => !v);
    if (!this.searchOpen()) {
      this.clearSearch();
    } else {
      // Focus input (with slight delay to allow rendering)
      setTimeout(() => {
        const input = document.querySelector('input[placeholder="Search products, categories, or keywords..."]') as HTMLInputElement;
        if (input) input.focus();
      }, 50);
    }
  }

  closeSearch() {
    this.searchOpen.set(false);
    this.clearSearch();
  }

  clearSearch() {
    this.searchQuery.set('');
    this.searchResults.set([]);
    this.totalSearchResults.set(0);
    this.searchSubject.next('');
  }

  onSearchInput(query: string) {
    this.searchQuery.set(query);
    this.searchSubject.next(query);
  }
}
