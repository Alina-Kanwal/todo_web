// lib/toast.ts
export type ToastType = 'success' | 'error' | 'info' | 'warning';

export interface ToastOptions {
  type?: ToastType;
  duration?: number; // in milliseconds, 0 for persistent
}

class ToastManager {
  private container: HTMLElement | null = null;

  constructor() {
    this.initContainer();
  }

  private initContainer() {
    // Create a container for toast notifications
    let container = document.getElementById('toast-container');

    if (!container) {
      container = document.createElement('div');
      container.id = 'toast-container';
      container.className = 'fixed top-4 right-4 z-50 space-y-2 max-w-sm';
      document.body.appendChild(container);
    }

    this.container = container;
  }

  show(message: string, options: ToastOptions = {}) {
    const { type = 'info', duration = 3000 } = options;

    const toast = document.createElement('div');
    toast.className = `
      p-4 rounded-md shadow-lg transform transition-all duration-300 ease-in-out
      ${this.getTypeClasses(type)}
      opacity-0 translate-y-2
    `;
    toast.textContent = message;

    // Add close button
    const closeButton = document.createElement('button');
    closeButton.innerHTML = '&times;';
    closeButton.className = 'ml-4 text-xl font-bold float-right';
    closeButton.onclick = () => this.removeToast(toast);
    toast.appendChild(closeButton);

    // Add to container
    this.container?.appendChild(toast);

    // Trigger animation
    setTimeout(() => {
      toast.classList.remove('opacity-0', 'translate-y-2');
    }, 10);

    // Auto-remove after duration
    if (duration > 0) {
      setTimeout(() => {
        this.removeToast(toast);
      }, duration);
    }
  }

  private removeToast(toast: HTMLElement) {
    toast.classList.add('opacity-0', 'translate-y-2');
    setTimeout(() => {
      toast.remove();
    }, 300);
  }

  private getTypeClasses(type: ToastType): string {
    switch (type) {
      case 'success':
        return 'bg-green-100 text-green-800 border border-green-200';
      case 'error':
        return 'bg-red-100 text-red-800 border border-red-200';
      case 'warning':
        return 'bg-yellow-100 text-yellow-800 border border-yellow-200';
      case 'info':
      default:
        return 'bg-blue-100 text-blue-800 border border-blue-200';
    }
  }
}

// Create a singleton instance
const toastManager = typeof window !== 'undefined' ? new ToastManager() : null;

export const toast = {
  success: (message: string, options?: ToastOptions) => {
    toastManager?.show(message, { ...options, type: 'success' });
  },
  error: (message: string, options?: ToastOptions) => {
    toastManager?.show(message, { ...options, type: 'error' });
  },
  info: (message: string, options?: ToastOptions) => {
    toastManager?.show(message, { ...options, type: 'info' });
  },
  warning: (message: string, options?: ToastOptions) => {
    toastManager?.show(message, { ...options, type: 'warning' });
  },
};