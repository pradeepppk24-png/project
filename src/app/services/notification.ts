import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Notification } from '../models/notification';
import { CollectionStore } from './collection-store';

@Injectable({ providedIn: 'root' })
export class NotificationService extends CollectionStore<Notification> {
  constructor() {
    super(inject(HttpClient), 'notifications');
  }

  loadNotifications() {
    return this.load();
  }

  addNotification(notification: Notification) {
    return this.create(notification);
  }

  updateNotification(id: string, changes: Partial<Notification>) {
    return this.update(id, changes);
  }

  deleteNotification(id: string) {
    return this.delete(id);
  }
}
