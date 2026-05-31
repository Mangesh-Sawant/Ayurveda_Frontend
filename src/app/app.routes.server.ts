import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  // Dynamic routes with URL params → Server-Side Render (not prerendered)
  { path: 'products/:id',               renderMode: RenderMode.Server },
  { path: 'admin/products/:id/edit',    renderMode: RenderMode.Server },

  // Auth-protected routes → CSR (no SSR needed; all user-specific)
  { path: 'cart',                       renderMode: RenderMode.Client },
  { path: 'account/**',                 renderMode: RenderMode.Client },
  { path: 'admin/**',                   renderMode: RenderMode.Client },

  // All other routes → Prerender at build time for max performance
  { path: '**',                         renderMode: RenderMode.Prerender },
];
