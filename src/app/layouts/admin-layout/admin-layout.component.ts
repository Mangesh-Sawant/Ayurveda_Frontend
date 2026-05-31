import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AdminSidebarComponent } from '../../shared/components/admin-sidebar/admin-sidebar.component';

@Component({
  selector: 'app-admin-layout',
  standalone: true,
  imports: [RouterOutlet, AdminSidebarComponent],
  template: `
    <div class="flex h-screen overflow-hidden bg-[#f3f4f5]">
      <app-admin-sidebar />
      <div class="flex-1 overflow-y-auto h-full relative">
        <router-outlet />
      </div>
    </div>
  `,
})
export class AdminLayoutComponent {}
