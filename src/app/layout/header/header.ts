import { DOCUMENT } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { filter } from 'rxjs';
import {
  COVERAGE_PLACES,
  LEGAL_LINKS,
  PLANS,
  SITE,
} from '../../core/config/site.config';
import { WA_DEFAULT_MESSAGE, waLink } from '../../core/utils/whatsapp';
import { Icon } from '../../shared/ui/icon/icon';
import { Logo } from '../../shared/ui/logo/logo';

type MenuId = 'planes' | 'servicios' | 'informacion';

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive, Icon, Logo],
  templateUrl: './header.html',
  styleUrl: './header.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '(window:scroll)': 'onScroll()',
    '(document:keydown)': 'onKeydown($event)',
    '(document:click)': 'onDocumentClick($event)',
  },
})
export class Header {
  private readonly router = inject(Router);
  private readonly destroyRef = inject(DestroyRef);
  private readonly document = inject(DOCUMENT);

  protected readonly site = SITE;
  protected readonly plans = PLANS;
  protected readonly places = COVERAGE_PLACES;
  protected readonly legalLinks = LEGAL_LINKS;
  protected readonly saldoUrl = SITE.saldoUrl;
  protected readonly softwareUrl = SITE.softwareUrl;
  protected readonly whatsappUrl = waLink(WA_DEFAULT_MESSAGE);

  protected readonly scrolled = signal(false);
  protected readonly openMenu = signal<MenuId | null>(null);
  protected readonly drawerOpen = signal(false);
  protected readonly mobileSection = signal<MenuId | null>(null);

  private readonly headerRef = viewChild<ElementRef<HTMLElement>>('header');
  private readonly drawerRef = viewChild<ElementRef<HTMLElement>>('drawer');
  private readonly toggleBtnRef = viewChild<ElementRef<HTMLButtonElement>>('menuToggle');
  private readonly canHover =
    typeof window !== 'undefined' && typeof window.matchMedia === 'function'
      ? window.matchMedia('(hover: hover) and (pointer: fine)')
      : null;

  constructor() {
    this.router.events
      .pipe(
        filter((event): event is NavigationEnd => event instanceof NavigationEnd),
        takeUntilDestroyed(),
      )
      .subscribe(() => {
        this.openMenu.set(null);
        if (this.drawerOpen()) {
          this.closeDrawer(false);
        }
      });

    this.destroyRef.onDestroy(() => this.unlockScroll());
  }

  /* Scroll: sombra sutil al despegarse del tope ------------------------- */
  protected onScroll(): void {
    const next = window.scrollY > 16;
    if (this.scrolled() !== next) {
      this.scrolled.set(next);
    }
  }

  /* Menús de escritorio -------------------------------------------------- */
  protected toggleMenu(id: MenuId, event: MouseEvent): void {
    event.stopPropagation();
    // En equipos con hover el menú ya se abrió al entrar el puntero; el clic
    // debe mantenerlo abierto. Con teclado (detail === 0) el clic sí alterna.
    const keepOpen = (this.canHover?.matches ?? false) && event.detail > 0;
    this.openMenu.update((current) => (current === id && !keepOpen ? null : id));
  }

  protected hoverMenu(id: MenuId): void {
    if (this.canHover?.matches) {
      this.openMenu.set(id);
    }
  }

  protected leaveMenu(): void {
    if (this.canHover?.matches) {
      this.openMenu.set(null);
    }
  }

  protected closeMenu(): void {
    this.openMenu.set(null);
  }

  /* Drawer móvil --------------------------------------------------------- */
  protected openDrawer(): void {
    this.mobileSection.set(null);
    this.openMenu.set(null);
    this.drawerOpen.set(true);
    this.lockScroll();
    setTimeout(() => {
      const panel = this.drawerRef()?.nativeElement;
      const first = panel?.querySelector<HTMLElement>(FOCUSABLE);
      (first ?? panel)?.focus();
    });
  }

  protected closeDrawer(returnFocus = true): void {
    if (!this.drawerOpen()) {
      return;
    }
    this.drawerOpen.set(false);
    this.mobileSection.set(null);
    this.unlockScroll();
    if (returnFocus) {
      this.toggleBtnRef()?.nativeElement.focus();
    }
  }

  protected toggleMobileSection(id: MenuId): void {
    this.mobileSection.update((current) => (current === id ? null : id));
  }

  /* Teclado y clics externos -------------------------------------------- */
  protected onKeydown(event: KeyboardEvent): void {
    if (event.key === 'Escape') {
      if (this.drawerOpen()) {
        this.closeDrawer();
      } else if (this.openMenu()) {
        this.openMenu.set(null);
      }
      return;
    }

    if (event.key === 'Tab' && this.drawerOpen()) {
      this.trapFocus(event);
    }
  }

  protected onDocumentClick(event: MouseEvent): void {
    if (!this.openMenu()) {
      return;
    }
    const target = event.target as Node | null;
    if (target && !this.headerRef()?.nativeElement.contains(target)) {
      this.openMenu.set(null);
    }
  }

  private trapFocus(event: KeyboardEvent): void {
    const panel = this.drawerRef()?.nativeElement;
    if (!panel) {
      return;
    }
    const focusables = Array.from(panel.querySelectorAll<HTMLElement>(FOCUSABLE));
    if (focusables.length === 0) {
      return;
    }
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    const active = this.document.activeElement;

    if (event.shiftKey && (active === first || !panel.contains(active))) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && active === last) {
      event.preventDefault();
      first.focus();
    }
  }

  private lockScroll(): void {
    this.document.body.style.overflow = 'hidden';
  }

  private unlockScroll(): void {
    this.document.body.style.overflow = '';
  }
}
