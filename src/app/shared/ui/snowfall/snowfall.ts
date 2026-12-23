import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  afterNextRender,
  inject,
  signal,
} from '@angular/core';

interface Snowflake {
  left: number;
  size: number;
  duration: number;
  delay: number;
  drift: number;
  opacity: number;
}

/**
 * Nieve decorativa para el hero (del 1 de diciembre al 1 de enero).
 * Los copos se generan solo en el navegador para no romper la hidratación.
 */
@Component({
  selector: 'app-snowfall',
  templateUrl: './snowfall.html',
  styleUrl: './snowfall.scss',
  host: { 'aria-hidden': 'true' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Snowfall {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly maxFlakes = 44;
  private readonly mobileMaxFlakes = 22;

  protected readonly flakes = signal<Snowflake[]>([]);

  constructor() {
    afterNextRender(() => {
      if (!this.isInFestivePeriod()) {
        return;
      }

      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return;
      }

      const isMobile = this.host.nativeElement.clientWidth < 768;
      const count = isMobile ? this.mobileMaxFlakes : this.maxFlakes;
      this.flakes.set(Array.from({ length: count }, () => this.createFlake()));
    });
  }

  /** Del 1 de diciembre a las 00:00 al 1 de enero a las 00:00 (hora local), cada año. */
  private isInFestivePeriod(): boolean {
    const now = new Date();
    const start = new Date(now.getFullYear(), 11, 1, 0, 0, 0, 0);
    const end = new Date(now.getFullYear() + 1, 0, 1, 0, 0, 0, 0);

    return now >= start && now < end;
  }

  private createFlake(): Snowflake {
    const duration = 7 + Math.random() * 11;

    return {
      left: Math.random() * 100,
      size: 6 + Math.random() * 12,
      duration,
      delay: -Math.random() * duration,
      drift: (Math.random() - 0.5) * 56,
      opacity: 0.35 + Math.random() * 0.55,
    };
  }
}
