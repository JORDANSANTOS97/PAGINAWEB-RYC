import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { map } from 'rxjs';
import {
  LEGAL_PAGES,
  type LegalPageData,
  type LegalSlug,
} from '../../../core/config/legal.data';
import { waLink } from '../../../core/utils/whatsapp';
import { Icon, type IconName } from '../../../shared/ui/icon/icon';
import { PageHero } from '../../../shared/ui/page-hero/page-hero';
import { ResourceList } from '../../../shared/ui/resource-list/resource-list';

interface RelatedLink {
  readonly label: string;
  readonly path: string;
  readonly icon: IconName;
}

const RELATED_LINKS: Record<LegalSlug, readonly RelatedLink[]> = {
  'internet-sano': [
    { label: 'Ley 1336 de 2009', path: '/ley-1336-de-2009', icon: 'file' },
    { label: 'Seguridad en la Red', path: '/seguridad-en-la-red', icon: 'shield' },
    { label: 'Régimen de protección al usuario', path: '/regimen-de-proteccion', icon: 'shield' },
    { label: 'Radicar una PQRSF', path: '/pqrs', icon: 'file' },
  ],
  'ley-1336-de-2009': [
    { label: 'Internet Sano', path: '/internet-sano', icon: 'shield' },
    { label: 'Seguridad en la Red', path: '/seguridad-en-la-red', icon: 'shield' },
    { label: 'Modelo de contrato', path: '/modelo-de-contrato', icon: 'file' },
    { label: 'Radicar una PQRSF', path: '/pqrs', icon: 'file' },
  ],
  'seguridad-en-la-red': [
    { label: 'Internet Sano', path: '/internet-sano', icon: 'shield' },
    { label: 'Ley 1336 de 2009', path: '/ley-1336-de-2009', icon: 'file' },
    { label: 'Política de Tratamiento de Datos', path: '/tratamiento-de-datos', icon: 'shield' },
    { label: 'Radicar una PQRSF', path: '/pqrs', icon: 'file' },
  ],
  'tratamiento-de-datos': [
    { label: 'Régimen de protección al usuario', path: '/regimen-de-proteccion', icon: 'shield' },
    { label: 'Modelo de contrato', path: '/modelo-de-contrato', icon: 'file' },
    { label: 'Seguridad en la Red', path: '/seguridad-en-la-red', icon: 'shield' },
    { label: 'Radicar una PQRSF', path: '/pqrs', icon: 'file' },
  ],
  'como-llegamos-a-tu-hogar': [
    { label: 'Zonas de cobertura', path: '/cobertura', icon: 'map-pin' },
    { label: 'Test de velocidad', path: '/velocidad', icon: 'gauge' },
    { label: 'Régimen de protección al usuario', path: '/regimen-de-proteccion', icon: 'shield' },
    { label: 'Radicar una PQRSF', path: '/pqrs', icon: 'file' },
  ],
  'regimen-de-proteccion': [
    { label: 'Política de Tratamiento de Datos', path: '/tratamiento-de-datos', icon: 'shield' },
    { label: 'Modelo de contrato', path: '/modelo-de-contrato', icon: 'file' },
    { label: 'Test de velocidad', path: '/velocidad', icon: 'gauge' },
    { label: 'Radicar una PQRSF', path: '/pqrs', icon: 'file' },
  ],
  'modelo-de-contrato': [
    { label: 'Régimen de protección al usuario', path: '/regimen-de-proteccion', icon: 'shield' },
    { label: 'Política de Tratamiento de Datos', path: '/tratamiento-de-datos', icon: 'shield' },
    { label: '¿Cómo llegamos a tu hogar?', path: '/como-llegamos-a-tu-hogar', icon: 'wifi' },
    { label: 'Radicar una PQRSF', path: '/pqrs', icon: 'file' },
  ],
};

/** Plantilla común para las páginas legales: hero + contenido con índice + panel lateral. */
@Component({
  selector: 'app-legal-page',
  imports: [Icon, PageHero, ResourceList, RouterLink],
  templateUrl: './legal-page.html',
  styleUrl: './legal-page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LegalPage {
  private readonly route = inject(ActivatedRoute);

  private readonly slug = toSignal(
    this.route.data.pipe(map((data) => data['slug'] as LegalSlug)),
    { initialValue: this.route.snapshot.data['slug'] as LegalSlug },
  );

  protected readonly page = computed<LegalPageData>(
    () => LEGAL_PAGES[this.slug()] ?? LEGAL_PAGES['internet-sano'],
  );

  protected readonly related = computed<readonly RelatedLink[]>(
    () => RELATED_LINKS[this.slug()] ?? [],
  );

  protected readonly helpUrl = waLink(
    'Hola, tengo una duda sobre la información legal publicada en la página web de R&C.',
  );
}
