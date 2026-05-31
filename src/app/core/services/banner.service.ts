import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';

export interface Banner {
  _id: string;
  title: string;
  subtitle?: string;
  imageUrl: string;
  link?: string;
  active: boolean;
  backgroundColor?: string;
  createdAt?: string;
}

@Injectable({ providedIn: 'root' })
export class BannerService {
  private readonly api = inject(ApiService);

  getActiveBanners(): Observable<Banner[]> {
    return this.api.get<Banner[]>('/banner');
  }

  getAllBanners(): Observable<Banner[]> {
    return this.api.get<Banner[]>('/banner/all');
  }

  createBanner(data: Partial<Banner>): Observable<Banner> {
    return this.api.post<Banner>('/banner', data);
  }

  updateBanner(id: string, data: Partial<Banner>): Observable<Banner> {
    return this.api.put<Banner>(`/banner/${id}`, data);
  }

  deleteBanner(id: string): Observable<{ message: string }> {
    return this.api.delete<{ message: string }>(`/banner/${id}`);
  }
}
