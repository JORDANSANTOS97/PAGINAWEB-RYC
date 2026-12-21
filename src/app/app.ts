import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  inject,
  afterNextRender,
  signal,
} from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SignalCursor } from './core/services/signal-cursor';
import { SeoService } from './core/services/seo.service';
import { SnowEffect } from './core/services/snow-effect';
import { Footer } from './layout/footer/footer';
import { Header } from './layout/header/header';
import { LoadingScreen } from './shared/ui/loading-screen/loading-screen';

const LOADER_MIN_VISIBLE_MS = 850;
const LOADER_MAX_WAIT_MS = 2400;
const LOADER_EXIT_MS = 420;

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, Footer, LoadingScreen],
  templateUrl: './app.html',
  styleUrl: './app.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {
  private readonly destroyRef = inject(DestroyRef);

  protected readonly showLoader = signal(true);
  protected readonly loaderLeaving = signal(false);

  constructor() {
    inject(SeoService).init();
    inject(SignalCursor);
    inject(SnowEffect);

    afterNextRender(() => {
      if (typeof document === 'undefined') {
        return;
      }

      const root = document.documentElement;
      const startedAt = performance.now();
      let hideTimer: number | undefined;
      let removeTimer: number | undefined;
      let maxWaitTimer: number | undefined;
      let scheduled = false;

      root.classList.add('ryc-is-loading');

      const removeLoader = () => {
        this.showLoader.set(false);
        this.loaderLeaving.set(false);
        root.classList.remove('ryc-is-loading');
      };

      const dismiss = () => {
        if (this.loaderLeaving()) {
          return;
        }

        const loader = document.querySelector<HTMLElement>('.ryc-loader');
        if (loader && getComputedStyle(loader).visibility === 'hidden') {
          removeLoader();
          return;
        }

        this.loaderLeaving.set(true);
        removeTimer = window.setTimeout(removeLoader, LOADER_EXIT_MS);
      };

      const scheduleDismiss = () => {
        if (scheduled) {
          return;
        }

        scheduled = true;
        const elapsed = performance.now() - startedAt;
        hideTimer = window.setTimeout(
          dismiss,
          Math.max(0, LOADER_MIN_VISIBLE_MS - elapsed),
        );
      };

      const onWindowLoad = () => scheduleDismiss();

      if (document.readyState === 'complete') {
        scheduleDismiss();
      } else {
        window.addEventListener('load', onWindowLoad, { once: true });
      }

      maxWaitTimer = window.setTimeout(scheduleDismiss, LOADER_MAX_WAIT_MS);

      this.destroyRef.onDestroy(() => {
        window.removeEventListener('load', onWindowLoad);
        if (hideTimer !== undefined) {
          window.clearTimeout(hideTimer);
        }
        if (removeTimer !== undefined) {
          window.clearTimeout(removeTimer);
        }
        if (maxWaitTimer !== undefined) {
          window.clearTimeout(maxWaitTimer);
        }
        root.classList.remove('ryc-is-loading');
      });
    });
  }
}
