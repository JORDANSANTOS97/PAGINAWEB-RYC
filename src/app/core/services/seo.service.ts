import { DOCUMENT } from '@angular/common';
import { DestroyRef, Injectable, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Meta, Title } from '@angular/platform-browser';
import { NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs';
import {
  SEO_META,
  SITE_URL,
  SeoBreadcrumb,
  SeoMeta,
  seoForRoute,
} from '../config/seo.data';
import { PLANS, SERVICES, SITE } from '../config/site.config';

const JSON_LD_ID = 'ryc-jsonld';
const ROBOTS = 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';

/**
 * Mantiene título, metadatos, canonical, Open Graph, Twitter Card y JSON-LD
 * sincronizados con la ruta activa. Funciona en navegador y en prerender estático.
 */
@Injectable({ providedIn: 'root' })
export class SeoService {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly router = inject(Router);
  private readonly document = inject(DOCUMENT);
  private readonly destroyRef = inject(DestroyRef);
  private initialized = false;

  init(): void {
    if (this.initialized) {
      return;
    }
    this.initialized = true;
    this.router.events
      .pipe(
        filter((event): event is NavigationEnd => event instanceof NavigationEnd),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe(() => this.update());
  }

  private update(): void {
    let route = this.router.routerState.snapshot.root;
    while (route.firstChild) {
      route = route.firstChild;
    }
    const seo =
      seoForRoute(route.data['seo'] as string | undefined, route.data['slug'] as string | undefined) ??
      SEO_META.home;
    const url = this.absoluteUrl(seo.path);
    const image = this.absoluteUrl(SITE.ogImage);

    this.document.documentElement.lang = SITE.language;
    this.title.setTitle(seo.title);

    this.setMeta('name', 'description', seo.description);
    this.setMeta('name', 'keywords', seo.keywords);
    this.setMeta('name', 'robots', ROBOTS);
    this.setMeta('name', 'author', SITE.name);
    this.setMeta('name', 'theme-color', '#334EAC');

    this.setMeta('property', 'og:site_name', SITE.name);
    this.setMeta('property', 'og:locale', SITE.locale);
    this.setMeta('property', 'og:type', 'website');
    this.setMeta('property', 'og:title', seo.title);
    this.setMeta('property', 'og:description', seo.description);
    this.setMeta('property', 'og:url', url);
    this.setMeta('property', 'og:image', image);
    this.setMeta('property', 'og:image:width', '1200');
    this.setMeta('property', 'og:image:height', '630');
    this.setMeta('property', 'og:image:alt', `${SITE.name} — ${SITE.brandName}`);

    this.setMeta('name', 'twitter:card', 'summary_large_image');
    this.setMeta('name', 'twitter:title', seo.title);
    this.setMeta('name', 'twitter:description', seo.description);
    this.setMeta('name', 'twitter:image', image);
    this.setMeta('name', 'twitter:image:alt', `${SITE.name} — ${SITE.brandName}`);

    this.setLink('canonical', url);
    this.setLink('alternate', url, 'es-CO');
    this.setJsonLd(seo, url);
  }

  private setMeta(attribute: 'name' | 'property', key: string, content: string): void {
    this.meta.updateTag({ [attribute]: key, content });
  }

  private setLink(rel: string, href: string, hreflang?: string): void {
    const selector = hreflang
      ? `link[rel="${rel}"][hreflang="${hreflang}"]`
      : `link[rel="${rel}"]:not([hreflang])`;
    let link = this.document.head.querySelector<HTMLLinkElement>(selector);
    if (!link) {
      link = this.document.createElement('link');
      link.setAttribute('rel', rel);
      if (hreflang) {
        link.setAttribute('hreflang', hreflang);
      }
      this.document.head.appendChild(link);
    }
    link.setAttribute('href', href);
  }

  private absoluteUrl(path: string): string {
    if (/^https?:\/\//i.test(path)) {
      return path;
    }
    return `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`;
  }

  private setJsonLd(seo: SeoMeta, url: string): void {
    this.document.getElementById(JSON_LD_ID)?.remove();
    const script = this.document.createElement('script');
    script.id = JSON_LD_ID;
    script.setAttribute('type', 'application/ld+json');
    script.textContent = JSON.stringify(this.buildGraph(seo, url));
    this.document.head.appendChild(script);
  }

  private buildGraph(seo: SeoMeta, url: string): Record<string, unknown> {
    const organizationId = `${SITE_URL}/#organization`;
    const websiteId = `${SITE_URL}/#website`;
    const webpageId = `${url}#webpage`;
    const breadcrumbId = `${url}#breadcrumb`;
    const image = this.absoluteUrl(SITE.ogImage);

    const organization = {
      '@type': ['Organization', 'LocalBusiness'],
      '@id': organizationId,
      name: SITE.name,
      legalName: SITE.name,
      alternateName: [...SITE.alternateNames],
      description:
        'Operador de telecomunicaciones en Cúcuta: internet por fibra óptica para hogares y empresas, infraestructura de red, software a la medida y soporte técnico.',
      url: `${SITE_URL}/`,
      logo: {
        '@type': 'ImageObject',
        url: this.absoluteUrl('/assets/img/icon-512.png'),
        width: 512,
        height: 512,
      },
      image,
      email: SITE.email,
      telephone: SITE.phoneTel,
      address: {
        '@type': 'PostalAddress',
        streetAddress: SITE.address.street,
        addressLocality: SITE.address.city,
        addressRegion: SITE.address.region,
        addressCountry: SITE.address.country,
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: SITE.geo.latitude,
        longitude: SITE.geo.longitude,
      },
      areaServed: [
        { '@type': 'City', name: 'Cúcuta' },
        { '@type': 'AdministrativeArea', name: 'Norte de Santander' },
      ],
      sameAs: [SITE.social.facebook, SITE.social.tiktok],
      contactPoint: [
        {
          '@type': 'ContactPoint',
          contactType: 'atención al cliente',
          telephone: SITE.phoneTel,
          email: SITE.email,
          availableLanguage: ['es-CO'],
          areaServed: 'CO',
        },
      ],
    };

    const website = {
      '@type': 'WebSite',
      '@id': websiteId,
      url: `${SITE_URL}/`,
      name: SITE.name,
      alternateName: [...SITE.alternateNames],
      inLanguage: SITE.language,
      publisher: { '@id': organizationId },
    };

    const breadcrumbs: readonly SeoBreadcrumb[] = seo.breadcrumbs ?? [
      { name: 'Inicio', path: '/' },
    ];
    const breadcrumb = {
      '@type': 'BreadcrumbList',
      '@id': breadcrumbId,
      itemListElement: breadcrumbs.map((crumb, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: crumb.name,
        item: this.absoluteUrl(crumb.path),
      })),
    };

    const webpage = {
      '@type': 'WebPage',
      '@id': webpageId,
      url,
      name: seo.title,
      description: seo.description,
      inLanguage: SITE.language,
      isPartOf: { '@id': websiteId },
      about: { '@id': organizationId },
      publisher: { '@id': organizationId },
      breadcrumb: { '@id': breadcrumbId },
      primaryImageOfPage: { '@type': 'ImageObject', url: image, width: 1200, height: 630 },
    };

    const graph: Record<string, unknown>[] = [organization, website, webpage, breadcrumb];

    if (seo.path === '/') {
      graph.push({
        '@type': 'OfferCatalog',
        '@id': `${SITE_URL}/#catalogo`,
        name: 'Planes y servicios de RYC SAS',
        itemListElement: [
          ...PLANS.map((plan) => ({
            '@type': 'Offer',
            name: `Plan ${plan.name}`,
            itemOffered: {
              '@type': 'Service',
              name: `Internet por fibra óptica ${plan.speedMbps} Mbps`,
              serviceType: 'Internet por fibra óptica',
              provider: { '@id': organizationId },
              areaServed: 'Cúcuta y Norte de Santander',
            },
          })),
          ...SERVICES.map((service) => ({
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: service.title,
              description: service.description,
              serviceType: service.tag,
              provider: { '@id': organizationId },
            },
          })),
        ],
      });
    }

    return { '@context': 'https://schema.org', '@graph': graph };
  }
}
