import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

/** Cabecera compacta para páginas internas: breadcrumb + badge + H1 + entradilla. */
@Component({
  selector: 'app-page-hero',
  imports: [RouterLink],
  template: `
    <section class="page-hero">
      <div class="container page-hero__inner">
        <nav class="page-hero__crumbs" aria-label="Ruta de navegación">
          <a routerLink="/">Inicio</a>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{{ title() }}</span>
        </nav>
        @if (eyebrow()) {
          <span class="badge badge--glass">{{ eyebrow() }}</span>
        }
        <h1>{{ title() }}</h1>
        @if (lead()) {
          <p class="page-hero__lead">{{ lead() }}</p>
        }
      </div>
    </section>
  `,
  styles: `
    :host {
      display: block;
    }

    .page-hero {
      padding-block: clamp(2.25rem, 5vw, 3.5rem) clamp(2.75rem, 6vw, 4.5rem);
      background: linear-gradient(160deg, #081f5c 0%, #0d2a70 100%);
      color: #fff;
    }

    .page-hero__inner {
      position: relative;
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      gap: 0.95rem;
    }

    .page-hero__crumbs {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 0.45rem;
      margin-bottom: 0.25rem;
      font-size: 0.78rem;
      color: rgba(231, 241, 255, 0.78);

      a {
        color: #fff;
        text-decoration: underline;
        text-decoration-color: rgba(208, 227, 255, 0.5);
        text-underline-offset: 3px;

        &:hover {
          text-decoration-color: #fff;
        }
      }
    }

    h1 {
      max-width: 24ch;
      font-size: clamp(1.85rem, 3.8vw, 3rem);
      line-height: 1.18;
      letter-spacing: 0.03em;
      color: #fff;
    }

    .page-hero__lead {
      max-width: 68ch;
      font-size: clamp(0.98rem, 1.3vw, 1.1rem);
      line-height: 1.7;
      color: rgba(231, 241, 255, 0.9);
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PageHero {
  readonly eyebrow = input('');
  readonly title = input.required<string>();
  readonly lead = input('');
}
