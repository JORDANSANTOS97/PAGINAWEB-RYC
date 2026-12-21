import { Injectable, DestroyRef, inject, afterNextRender } from '@angular/core';

/**
 * Snowflake effect service for festive decorations.
 * Displays snowflakes from December 1st 00:00 to January 1st 00:00.
 * Subtle design without patterns, grids, or unnecessary animations.
 */
@Injectable({ providedIn: 'root' })
export class SnowEffect {
  private readonly destroyRef = inject(DestroyRef);
  private container: HTMLElement | null = null;
  private snowflakes: Element[] = [];
  private readonly maxSnowflakes = 60;

  /** Check if we're in the festive period (Dec 1 - Jan 1) */
  private isInFestivePeriod(): boolean {
    const now = new Date();
    const start = new Date(now.getFullYear(), 11, 1, 0, 0, 0); // Dec 1
    const end = new Date(now.getFullYear() + 1, 0, 1, 0, 0, 0); // Jan 1 next year

    return now >= start && now < end;
  }

  constructor() {
    afterNextRender(() => {
      if (!this.isInFestivePeriod()) return;
      if (typeof document === 'undefined') return;

      this.init();
    });

    inject(DestroyRef).onDestroy(() => {
      this.destroy();
    });
  }

  private init(): void {
    if (!this.isInFestivePeriod()) return;

    this.container = document.createElement('div');
    this.container.className = 'snow-container';
    this.container.setAttribute('aria-hidden', 'true');
    document.body.appendChild(this.container);

    this.createSnowflakes();
  }

  private createSnowflakes(): void {
    if (!this.container) return;

    for (let i = 0; i < this.maxSnowflakes; i++) {
      const flake = this.createSingleSnowflake();
      this.container?.appendChild(flake);
      this.snowflakes.push(flake);
    }
  }

  private createSingleSnowflake(): HTMLDivElement {
    const flake = document.createElement('div');
    flake.className = 'snowflake';
    flake.setAttribute('aria-hidden', 'true');

    // Random size (4-18px) - smaller to more natural
    const size = 4 + Math.random() * 14;
    flake.style.width = `${size}px`;
    flake.style.height = `${size}px`;

    // Random horizontal position
    flake.style.left = `${Math.random() * 100}%`;

    // Random starting vertical position (0-100vh)
    flake.style.top = `${Math.random() * 100}vh`;

    // Snowflake character
    flake.textContent = '❅';

    // Set animation properties
    const duration = 6 + Math.random() * 15; // 6-21 seconds
    const delay = -(Math.random() * 20); // Negative to start mid-animation
    const speed = 0.3 + Math.random() * 0.7; // Base fall speed

    flake.style.animationDuration = `${duration}s`;
    flake.style.animationDelay = `${delay}s`;
    flake.style.setProperty('--fall-speed', `${speed}`);

    // Random size variation
    const scale = 0.5 + Math.random() * 0.8;
    flake.style.transform = `scale(${scale})`;

    // Random rotation
    const rotate = Math.random() * 360;
    flake.style.transform += ` rotate(${rotate}deg)`;

    // Opacity variation for depth
    const opacity = 0.3 + Math.random() * 0.7;
    flake.style.opacity = opacity.toString();

    return flake;
  }

  private destroy(): void {
    if (this.container && this.container.parentNode) {
      this.container.parentNode.removeChild(this.container);
      this.container = null;
    }

    this.snowflakes = [];
  }
}

/** Service decorator for standalone usage */
@Injectable({ providedIn: 'root' })
export class SnowflakeEffect {
  private static instance: SnowEffect | null = null;

  static init(): void {
    if (!SnowflakeEffect.instance) {
      SnowflakeEffect.instance = new SnowEffect();
    }
  }
}