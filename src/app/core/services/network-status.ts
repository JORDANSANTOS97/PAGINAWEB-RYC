import { DestroyRef, Injectable, afterNextRender, inject } from '@angular/core';
import { signal } from '@angular/core';

/**
 * Estado real de conexión del navegador.
 * Empieza en `null` para que SSR y la primera hidratación coincidan; el valor
 * real se publica tras el primer render y se mantiene con los eventos online/offline.
 */
@Injectable({ providedIn: 'root' })
export class NetworkStatus {
  private readonly destroyRef = inject(DestroyRef);
  private readonly status = signal<boolean | null>(null);

  readonly online = this.status.asReadonly();

  constructor() {
    afterNextRender(() => {
      if (typeof window === 'undefined') {
        return;
      }

      this.status.set(window.navigator.onLine);

      const onOnline = () => this.status.set(true);
      const onOffline = () => this.status.set(false);

      window.addEventListener('online', onOnline);
      window.addEventListener('offline', onOffline);

      this.destroyRef.onDestroy(() => {
        window.removeEventListener('online', onOnline);
        window.removeEventListener('offline', onOffline);
      });
    });
  }
}
