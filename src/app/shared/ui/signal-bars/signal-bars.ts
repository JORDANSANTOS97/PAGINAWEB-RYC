import {
  ChangeDetectionStrategy,
  Component,
  input,
} from '@angular/core';

export type SignalBarsState = 'online' | 'offline' | 'checking' | 'active';

/**
 * Indicador compacto de estado de señal (cuatro barras crecientes).
 * No es decorativo: comunica en línea, sin conexión, comprobando o midiendo.
 */
@Component({
  selector: 'app-signal-bars',
  template: `
    <span
      class="signal-bars"
      [class.signal-bars--online]="state() === 'online'"
      [class.signal-bars--offline]="state() === 'offline'"
      [class.signal-bars--checking]="state() === 'checking'"
      [class.signal-bars--active]="state() === 'active'"
      aria-hidden="true"
    >
      <span></span>
      <span></span>
      <span></span>
      <span></span>
    </span>
  `,
  styles: `
    :host {
      display: inline-flex;
      flex-shrink: 0;
      line-height: 0;
    }

    .signal-bars {
      display: inline-flex;
      align-items: flex-end;
      gap: 2px;
      width: 18px;
      height: 15px;
    }

    .signal-bars span {
      flex: 1;
      border-radius: 1.5px;
      background: currentColor;
      opacity: 0.24;
    }

    .signal-bars span:nth-child(1) {
      height: 4px;
    }

    .signal-bars span:nth-child(2) {
      height: 7px;
    }

    .signal-bars span:nth-child(3) {
      height: 10px;
    }

    .signal-bars span:nth-child(4) {
      height: 14px;
    }

    .signal-bars--online span,
    .signal-bars--active span {
      opacity: 1;
    }

    .signal-bars--checking span:nth-child(1),
    .signal-bars--checking span:nth-child(2) {
      opacity: 0.78;
    }

    .signal-bars--offline span {
      opacity: 0.24;
    }

    .signal-bars--offline span:nth-child(1) {
      opacity: 0.68;
    }

    @media (prefers-reduced-motion: no-preference) {
      .signal-bars span {
        transition: opacity var(--dur-base) var(--ease-out);
      }

      .signal-bars span:nth-child(1) {
        transition-delay: 0ms;
      }

      .signal-bars span:nth-child(2) {
        transition-delay: 45ms;
      }

      .signal-bars span:nth-child(3) {
        transition-delay: 90ms;
      }

      .signal-bars span:nth-child(4) {
        transition-delay: 135ms;
      }
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SignalBars {
  readonly state = input<SignalBarsState>('online');
}
