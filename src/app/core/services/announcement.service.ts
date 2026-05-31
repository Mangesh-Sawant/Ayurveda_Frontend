import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

export interface Announcement {
  _id?: string;
  text: string;
  link: string;
  active: boolean;
  createdAt?: string;
  updatedAt?: string;
}

@Injectable({
  providedIn: 'root'
})
export class AnnouncementService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/announcement`;

  getAnnouncement(): Observable<Announcement> {
    return this.http.get<Announcement>(this.apiUrl);
  }

  updateAnnouncement(data: Partial<Announcement>): Observable<Announcement> {
    return this.http.post<Announcement>(this.apiUrl, data);
  }
}
