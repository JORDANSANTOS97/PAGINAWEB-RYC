import { DestroyRef, Injectable, afterNextRender, inject } from '@angular/core';

const CURSOR_SIZE = 34;
const INTERACTIVE_SELECTOR =
  'a[href], button:not([disabled]), [role="button"]:not([aria-disabled="true"]), input, select, textarea, label, summary, [tabindex]:not([tabindex="-1"])';

const CURSOR_MARKUP = `
  <svg viewBox="0 0 34 34" width="34" height="34" fill="none" aria-hidden="true" focusable="false">
    <path class="signal-cursor__arc signal-cursor__arc--outer" d="M7 12c5-5 15-5 20 0" />
    <path class="signal-cursor__arc signal-cursor__arc--inner" d="M10 16c4-4 10-4 14 0" />
    <circle class="signal-cursor__dot" cx="17" cy="20" r="2" />
  </svg>
`;

/**
 * Cursor de señal: un acompañante diminuto del puntero.
 * No reemplaza el cursor nativo y no interfiere con la interacción; solo
 * refuerza la idea de red y comunicación de forma discreta.
 */
@Injectable({ providedIn: 'root' })
export class SignalCursor {
  private readonly destroyRef = inject(DestroyRef);
  private cursor: HTMLSpanElement | null = null;
  private pressTimer: number | null = null;
  private enabled = false;

  constructor() {
    afterNextRender(() => this.initialize());
  }

  private initialize(): void {
    if (typeof document === 'undefined' || typeof window === 'undefined') {
      return;
    }

    const finePointer =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(pointer: fine)').matches;
    const reducedMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!finePointer || reducedMotion) {
      return;
    }

    this.enabled = true;
    const cursor = document.createElement('span');
    cursor.className = 'signal-cursor';
    cursor.setAttribute('aria-hidden', 'true');
    cursor.innerHTML = CURSOR_MARKUP;
    document.body.appendChild(cursor);
    this.cursor = cursor;

    const onPointerMove = (event: PointerEvent) => {
      if (!this.enabled || !event.isPrimary) {
        return;
      }

      this.move(event.clientX, event.clientY, event.target);
    };

    const onPointerDown = (event: PointerEvent) => {
      if (!this.enabled || !event.isPrimary) {
        return;
      }

      this.move(event.clientX, event.clientY, event.target);
      this.pulse();
    };

    const onPointerLeave = () => {
      this.hide();
    };

    document.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('pointerdown', onPointerDown, { passive: true });
    document.addEventListener('pointerleave', onPointerLeave, { passive: true });

    this.destroyRef.onDestroy(() => {
      document.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('pointerleave', onPointerLeave);
      this.clear();
    });
  }

  private move(clientX: number, clientY: number, target: EventTarget | null): void {
    const cursor = this.cursor;
    if (!cursor) {
      return;
    }

    const interactive =
      target instanceof Element && target.closest<HTMLElement>(INTERACTIVE_SELECTOR);

    cursor.style.transform = `translate3d(${clientX + 10}px, ${clientY - 8}px, 0) translate(-50%, -50%)`;
    cursor.classList.add('is-visible');
    cursor.classList.toggle('is-linked', Boolean(interactive));
  }

  private pulse(): void {
    const cursor = this.cursor;
    if (!cursor) {
      return;
    }

    cursor.classList.remove('is-pressed');
    void cursor.offsetWidth;
    cursor.classList.add('is-pressed');

    if (this.pressTimer !== null) {
      window.clearTimeout(this.pressTimer);
    }

    this.pressTimer = window.setTimeout(() => {
      cursor.classList.remove('is-pressed');
      this.pressTimer = null;
    }, 220);
  }

  private hide(): void {
    this.cursor?.classList.remove('is-visible');
  }

  private clear(): void {
    if (this.pressTimer !== null && typeof window !== 'undefined') {
      window.clearTimeout(this.pressTimer);
      this.pressTimer = null;
    }

    this.cursor?.remove();
    this.cursor = null;
    this.enabled = false;
  }
}
