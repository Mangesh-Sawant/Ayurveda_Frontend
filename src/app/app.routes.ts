import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';
import { adminGuard } from './core/guards/admin.guard';
import { guestGuard } from './core/guards/guest.guard';
import { PublicLayoutComponent } from './layouts/public-layout/public-layout.component';
import { AuthLayoutComponent } from './layouts/auth-layout/auth-layout.component';
import { AdminLayoutComponent } from './layouts/admin-layout/admin-layout.component';

export const routes: Routes = [
  // ── Public ──────────────────────────────────────────────────────
  {
    path: '',
    component: PublicLayoutComponent,
    children: [
      {
        path: '',
        loadComponent: () => import('./features/home/home.component').then(m => m.HomeComponent),
        title: 'Ayurveda — Ancient Wisdom, Modern Precision',
      },
      {
        path: 'products',
        loadComponent: () => import('./features/products/product-list/product-list.component').then(m => m.ProductListComponent),
        title: 'Wellness Products - Ayurveda',
      },
      {
        path: 'products/:id',
        loadComponent: () => import('./features/products/product-detail/product-detail.component').then(m => m.ProductDetailComponent),
        title: 'Product | Ayurveda',
      },
      {
        path: 'about',
        loadComponent: () => import('./features/about/about.component').then(m => m.AboutComponent),
        title: 'About Us — Ayurveda',
      },
      {
        path: 'faq',
        loadComponent: () => import('./features/faq/faq.component').then(m => m.FaqComponent),
        title: 'FAQ — Ayurveda',
      },
      {
        path: 'contact',
        loadComponent: () => import('./features/contact/contact.component').then(m => m.ContactComponent),
        title: 'Contact Us | Ayurveda',
      },
      // ── Protected (auth required) ──
      {
        path: 'cart',
        canActivate: [authGuard],
        loadComponent: () => import('./features/cart/cart.component').then(m => m.CartComponent),
        title: 'Your Cart | Ayurveda',
      },
      {
        path: 'account',
        canActivate: [authGuard],
        children: [
          {
            path: 'profile',
            loadComponent: () => import('./features/account/profile/profile.component').then(m => m.ProfileComponent),
            title: 'My Profile | Ayurveda',
          },
          {
            path: 'notifications',
            loadComponent: () => import('./features/account/notifications/notifications.component').then(m => m.NotificationsComponent),
            title: 'Notifications | Ayurveda',
          },
          {
            path: 'orders',
            loadComponent: () => import('./features/account/orders/orders.component').then(m => m.AccountOrdersComponent),
            title: 'My Orders | Ayurveda',
          },
          { path: '', redirectTo: 'profile', pathMatch: 'full' },
        ],
      },
    ],
  },

  // ── Auth (guest only) ────────────────────────────────────────────
  {
    path: 'auth',
    component: AuthLayoutComponent,
    canActivate: [guestGuard],
    children: [
      {
        path: 'login',
        loadComponent: () => import('./features/auth/login/login.component').then(m => m.LoginComponent),
        title: 'Login | Ayurveda',
      },
      {
        path: 'register',
        loadComponent: () => import('./features/auth/register/register.component').then(m => m.RegisterComponent),
        title: 'Create Account | Ayurveda',
      },
      {
        path: 'forgot-password',
        loadComponent: () => import('./features/auth/forgot-password/forgot-password.component').then(m => m.ForgotPasswordComponent),
        title: 'Forgot Password | Ayurveda',
      },
      { path: '', redirectTo: 'login', pathMatch: 'full' },
    ],
  },

  // ── Admin ────────────────────────────────────────────────────────
  {
    path: 'admin',
    component: AdminLayoutComponent,
    canActivate: [adminGuard],
    children: [
      {
        path: '',
        loadComponent: () => import('./features/admin/dashboard/dashboard.component').then(m => m.AdminDashboardComponent),
        title: 'Dashboard | Admin',
      },
      {
        path: 'products',
        children: [
          {
            path: '',
            loadComponent: () => import('./features/admin/products/product-list/admin-product-list.component').then(m => m.AdminProductListComponent),
            title: 'Products | Admin',
          },
          {
            path: 'add',
            loadComponent: () => import('./features/admin/products/product-form/admin-product-form.component').then(m => m.AdminProductFormComponent),
            title: 'Add Product | Admin',
          },
          {
            path: ':id/edit',
            loadComponent: () => import('./features/admin/products/product-form/admin-product-form.component').then(m => m.AdminProductFormComponent),
            title: 'Edit Product | Admin',
          },
        ],
      },
      {
        path: 'orders',
        loadComponent: () => import('./features/admin/orders/admin-orders.component').then(m => m.AdminOrdersComponent),
        title: 'Orders | Admin',
      },
      {
        path: 'users',
        loadComponent: () => import('./features/admin/users/admin-users.component').then(m => m.AdminUsersComponent),
        title: 'Users | Admin',
      },
      {
        path: 'messages',
        loadComponent: () => import('./features/admin/messages/admin-messages.component').then(m => m.AdminMessagesComponent),
        title: 'Messages | Admin',
      },
      {
        path: 'settings',
        loadComponent: () => import('./features/admin/settings/admin-settings.component').then(m => m.AdminSettingsComponent),
        title: 'Settings | Admin',
      },
      {
        path: 'marketing',
        loadComponent: () => import('./features/admin/marketing/admin-marketing.component').then(m => m.AdminMarketingComponent),
        title: 'Marketing | Admin',
      },
      {
        path: 'marketing/banners',
        loadComponent: () => import('./features/admin/marketing/admin-banners.component').then(m => m.AdminBannersComponent),
        title: 'Manage Banners | Admin',
      },
    ],
  },

  // ── Fallback ────────────────────────────────────────────────────
  { path: '**', redirectTo: '' },
];
