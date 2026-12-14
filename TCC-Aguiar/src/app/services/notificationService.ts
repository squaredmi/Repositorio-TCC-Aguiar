
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Notification {
  id: number;
  type: 'like' | 'comment' | 'follow' | 'report';
  postId: number | null;
  isRead: boolean | number;
  createdAt: string;
  actorId: number;
  actorFirstName: string;
  actorLastName: string;
  actorUsername: string;
  actorProfilePhoto: string | null;
}

@Injectable({
  providedIn: 'root'
})
export class NotificationService {

  private readonly apiUrl = 'http://localhost:3000/api/notifications';

  constructor(private http: HttpClient) {}

  getNotifications(): Observable<{
    total: number;
    notifications: Notification[];
  }> {
    return this.http.get<{
      total: number;
      notifications: Notification[];
    }>(this.apiUrl);
  }

  getUnreadCount(): Observable<{ count: number }> {
    return this.http.get<{ count: number }>(
      `${this.apiUrl}/unread-count`
    );
  }
}
