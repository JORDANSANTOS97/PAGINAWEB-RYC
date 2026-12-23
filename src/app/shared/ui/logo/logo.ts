import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

/** Logotipo oficial de R&C (versión color o blanca para fondos oscuros). */
@Component({
  selector: 'app-logo',
  template: `
    <img
      [src]="src()"
      width="348"
      height="166"
      [alt]="alt()"
      [class.logo--white]="variant() === 'white'"
      decoding="async"
    />
  `,
  styles: `
    :host {
      display: inline-flex;
      align-items: center;
    }

    img {
      width: auto;
      height: 100%;
      object-fit: contain;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Logo {
  readonly variant = input<'color' | 'white'>('color');
  readonly alt = input('R&C Redes y Comunicaciones');

  protected readonly src = computed(() =>
    this.variant() === 'white'
      ? '/assets/img/logo-ryc-white.png'
      : '/assets/img/logo-ryc.png',
  );
}
