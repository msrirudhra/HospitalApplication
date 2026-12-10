import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NotificationService, ToastType } from '../../services/notification.service';

@Component({
  selector: 'app-toast-container',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="toast-stack" aria-live="polite" aria-atomic="true">
      @for (toast of notificationService.notifications(); track toast.id) {
        <div class="toast-card" [class]="'toast-card toast-' + toast.type" role="status">
          <div class="toast-icon">
            <span class="material-icons">{{ getIcon(toast.type) }}</span>
          </div>
          <div class="toast-body">
            <div class="toast-title">{{ toast.title }}</div>
            <div class="toast-message">{{ toast.message }}</div>
          </div>
          <button
            type="button"
            class="toast-close"
            (click)="notificationService.dismiss(toast.id)"
            aria-label="Close notification"
          >
            <span class="material-icons">close</span>
          </button>
          <div class="toast-progress" [style.animation-duration.ms]="toast.duration"></div>
        </div>
      }
    </div>
  `,
  styles: [
    `
      .toast-stack {
        position: fixed;
        top: 20px;
        right: 20px;
        z-index: 10000;
        display: flex;
        flex-direction: column;
        gap: 12px;
        width: min(380px, calc(100vw - 32px));
        pointer-events: none;
      }

      .toast-card {
        pointer-events: auto;
        position: relative;
        overflow: hidden;
        display: flex;
        align-items: flex-start;
        gap: 12px;
        padding: 14px 16px 16px;
        border-radius: 12px;
        background: #ffffff;
        color: #1e293b;
        border-left: 4px solid #3b82f6;
        box-shadow: 0 12px 30px rgba(15, 23, 42, 0.14), 0 2px 8px rgba(15, 23, 42, 0.08);
        animation: toastSlideIn 0.28s cubic-bezier(0.21, 1.02, 0.73, 1) forwards;
        font-family: 'Inter', 'Poppins', sans-serif;
      }

      .toast-success {
        border-left-color: #16a34a;
      }
      .toast-success .toast-icon {
        background: #dcfce7;
        color: #16a34a;
      }
      .toast-success .toast-progress {
        background: #16a34a;
      }

      .toast-error {
        border-left-color: #dc2626;
      }
      .toast-error .toast-icon {
        background: #fee2e2;
        color: #dc2626;
      }
      .toast-error .toast-progress {
        background: #dc2626;
      }

      .toast-warning {
        border-left-color: #d97706;
      }
      .toast-warning .toast-icon {
        background: #fef3c7;
        color: #d97706;
      }
      .toast-warning .toast-progress {
        background: #d97706;
      }

      .toast-info {
        border-left-color: #2563eb;
      }
      .toast-info .toast-icon {
        background: #dbeafe;
        color: #2563eb;
      }
      .toast-info .toast-progress {
        background: #2563eb;
      }

      .toast-icon {
        width: 34px;
        height: 34px;
        border-radius: 10px;
        display: flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
      }

      .toast-icon .material-icons {
        font-size: 20px;
      }

      .toast-body {
        flex: 1;
        min-width: 0;
      }

      .toast-title {
        font-size: 13.5px;
        font-weight: 700;
        color: #0f172a;
        margin-bottom: 2px;
      }

      .toast-message {
        font-size: 13px;
        line-height: 1.4;
        color: #475569;
        word-break: break-word;
      }

      .toast-close {
        background: transparent;
        border: none;
        padding: 2px;
        margin: -2px -4px 0 0;
        cursor: pointer;
        color: #94a3b8;
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: 6px;
        transition: color 0.15s ease, background-color 0.15s ease;
      }

      .toast-close:hover {
        color: #334155;
        background: #f1f5f9;
      }

      .toast-close .material-icons {
        font-size: 18px;
      }

      .toast-progress {
        position: absolute;
        left: 0;
        bottom: 0;
        height: 3px;
        width: 100%;
        transform-origin: left;
        animation-name: toastShrink;
        animation-timing-function: linear;
        animation-fill-mode: forwards;
        opacity: 0.75;
      }

      @keyframes toastSlideIn {
        from {
          opacity: 0;
          transform: translateX(48px);
        }
        to {
          opacity: 1;
          transform: translateX(0);
        }
      }

      @keyframes toastShrink {
        from {
          transform: scaleX(1);
        }
        to {
          transform: scaleX(0);
        }
      }
    `
  ]
})
export class ToastContainerComponent {
  constructor(public notificationService: NotificationService) {}

  getIcon(type: ToastType): string {
    switch (type) {
      case 'success':
        return 'check_circle';
      case 'error':
        return 'error';
      case 'warning':
        return 'warning';
      default:
        return 'info';
    }
  }
}
