import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';

export interface ContactMessage {
  _id?: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  status?: 'unread' | 'read';
  createdAt?: string;
}

@Injectable({ providedIn: 'root' })
export class ContactService {
  private readonly api = inject(ApiService);

  submitMessage(data: ContactMessage): Observable<{ message: string, contactMessage: ContactMessage }> {
    return this.api.post<{ message: string, contactMessage: ContactMessage }>('/contact', data);
  }

  getMessages(): Observable<ContactMessage[]> {
    return this.api.get<ContactMessage[]>('/contact');
  }
}
