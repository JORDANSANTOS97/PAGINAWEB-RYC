import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/** Encabezado editorial de sección: badge opcional + h2 + descripción breve. */
@Component({
  selector: 'app-section-heading',
  template: `
    <div
      class="section-heading"
      [class.section-heading--center]="align() === 'center'"
      [class.section-heading--dark]="tone() === 'dark'"
    >
      @if (eyebrow()) {
        <span class="badge section-heading__eyebrow">{{ eyebrow() }}</span>
      }
      <h2 class="section-heading__title">{{ title() }}</h2>
      @if (description()) {
        <p class="section-heading__desc">{{ description() }}</p>
      }
    </div>
  `,
  styles: `
    :host {
      display: block;
    }

    .section-heading {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      gap: 0.9rem;
      max-width: 46rem;
    }

    .section-heading--center {
      align-items: center;
      margin-inline: auto;
      text-align: center;
    }

    .section-heading__title {
      color: var(--text-primary);
    }

    .section-heading__desc {
      color: var(--text-muted);
      font-size: 1.05rem;
      line-height: 1.7;
    }

    .section-heading--dark .section-heading__title {
      color: #fff;
    }

    .section-heading--dark .section-heading__desc {
      color: rgba(255, 255, 255, 0.78);
    }

    .section-heading--dark .section-heading__eyebrow {
      color: var(--color-surface-ice);
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SectionHeading {
  readonly eyebrow = input('');
  readonly title = input.required<string>();
  readonly description = input('');
  readonly align = input<'left' | 'center'>('left');
  readonly tone = input<'light' | 'dark'>('light');
}
