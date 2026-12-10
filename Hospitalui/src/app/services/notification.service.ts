import { Injectable, signal } from '@angular/core';

export type ToastType = 'success' | 'error' | 'warning' | 'info';

export interface ToastNotification {
  id: number;
  title: string;
  message: string;
  type: ToastType;
  duration: number;
}

@Injectable({
  providedIn: 'root'
})
export class NotificationService {
  private nextId = 1;
  readonly notifications = signal<ToastNotification[]>([]);

  show(message: string, type: ToastType = 'info', title?: string, duration = 4000) {
    const id = this.nextId++;
    const resolvedTitle = title ?? this.defaultTitle(type);
    const toast: ToastNotification = { id, title: resolvedTitle, message, type, duration };

    this.notifications.update((list) => [...list, toast]);

    if (duration > 0 && typeof window !== 'undefined') {
      window.setTimeout(() => this.dismiss(id), duration);
    }
  }

  success(message: string, title = 'Success', duration = 4000) {
    this.show(message, 'success', title, duration);
  }

  error(message: string, title = 'Error', duration = 5000) {
    this.show(message, 'error', title, duration);
  }

  warning(message: string, title = 'Warning', duration = 4500) {
    this.show(message, 'warning', title, duration);
  }

  info(message: string, title = 'Notification', duration = 4000) {
    this.show(message, 'info', title, duration);
  }

  dismiss(id: number) {
    this.notifications.update((list) => list.filter((item) => item.id !== id));
  }

  private defaultTitle(type: ToastType): string {
    switch (type) {
      case 'success':
        return 'Success';
      case 'error':
        return 'Error';
      case 'warning':
        return 'Warning';
      default:
        return 'Notification';
    }
  }
}
