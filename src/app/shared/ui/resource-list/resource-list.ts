import { NgTemplateOutlet } from '@angular/common';
import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import type { LegalResource } from '../../../core/config/legal.data';
import { Icon, type IconName } from '../icon/icon';

/** Lista de recursos legales: enlaces internos (routerLink), externos y descargas. */
@Component({
  selector: 'app-resource-list',
  imports: [NgTemplateOutlet, RouterLink, Icon],
  template: `
    <ul class="res-list">
      @for (res of resources(); track res.href) {
        <li>
          @if (isRouterLink(res.href)) {
            <a class="res" [routerLink]="res.href">
              <ng-container
                [ngTemplateOutlet]="content"
                [ngTemplateOutletContext]="{ $implicit: res }"
              />
            </a>
          } @else {
            <a
              class="res"
              [href]="res.href"
              [attr.target]="opensNewTab(res.href) ? '_blank' : null"
              [attr.rel]="opensNewTab(res.href) ? 'noopener noreferrer' : null"
            >
              <ng-container
                [ngTemplateOutlet]="content"
                [ngTemplateOutletContext]="{ $implicit: res }"
              />
            </a>
          }
        </li>
      }
    </ul>

    <ng-template #content let-res>
      <span class="res__icon" aria-hidden="true">
        <app-icon [name]="iconFor(res)" [size]="18" />
      </span>
      <span class="res__body">
        <span class="res__label">{{ res.label }}</span>
        @if (res.description) {
          <span class="res__desc">{{ res.description }}</span>
        }
      </span>
      <app-icon class="res__arrow" name="arrow-right" [size]="16" />
    </ng-template>
  `,
  styles: `
    :host {
      display: block;
    }

    .res-list {
      display: grid;
      gap: 0.65rem;
    }

    .res {
      display: flex;
      align-items: center;
      gap: 0.85rem;
      padding: 0.8rem 0.95rem;
      border: 1px solid var(--border-subtle);
      border-radius: var(--radius-md);
      background: var(--color-surface-white);
      color: var(--text-primary);
      transition:
        border-color var(--dur-fast) var(--ease-out),
        background-color var(--dur-fast) var(--ease-out);

      &:hover {
        border-color: var(--color-brand-secondary);
        background: var(--color-surface-tint);
      }
    }

    .res__icon {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      width: 38px;
      height: 38px;
      border-radius: var(--radius-md);
      background: var(--color-surface-ice);
      color: var(--color-brand-primary);
      transition:
        background-color var(--dur-base) var(--ease-out),
        color var(--dur-base) var(--ease-out);
    }

    .res:hover .res__icon,
    .res:focus-visible .res__icon {
      background: var(--color-brand-primary);
      color: #fff;
    }

    .res__body {
      display: flex;
      flex-direction: column;
      gap: 0.1rem;
      min-width: 0;
      flex: 1;
    }

    .res__label {
      font-size: 0.9rem;
      font-weight: 600;
      line-height: 1.4;
      color: var(--text-primary);
      overflow-wrap: anywhere;
    }

    .res__desc {
      font-size: 0.8rem;
      line-height: 1.45;
      color: var(--text-muted);
      overflow-wrap: anywhere;
    }

    .res__arrow {
      flex-shrink: 0;
      color: var(--color-brand-primary);
      transition: color var(--dur-fast) var(--ease-out);
    }

    .res:hover .res__arrow,
    .res:focus-visible .res__arrow {
      color: var(--color-brand-navy);
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ResourceList {
  readonly resources = input.required<readonly LegalResource[]>();

  protected isRouterLink(href: string): boolean {
    return href.startsWith('/') && !href.includes('#');
  }

  protected opensNewTab(href: string): boolean {
    return href.startsWith('http');
  }

  protected iconFor(resource: LegalResource): IconName {
    if (resource.download) {
      return 'file';
    }
    return this.isRouterLink(resource.href) ? 'arrow-right' : 'external';
  }
}
