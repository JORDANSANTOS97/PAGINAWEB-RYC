import { LEGAL_PAGES } from './legal.data';
import { SITE } from './site.config';

export type StaticSeoKey = 'home' | 'servicios' | 'cobertura' | 'velocidad' | 'pqrs';

export interface SeoBreadcrumb {
  readonly name: string;
  readonly path: string;
}

export interface SeoMeta {
  readonly title: string;
  readonly description: string;
  readonly path: string;
  readonly keywords: string;
  readonly breadcrumbs?: readonly SeoBreadcrumb[];
}

const BASE_KEYWORDS =
  'RYC SAS, R&C Redes y Comunicaciones, internet Cúcuta, fibra óptica Cúcuta, Norte de Santander';

function buildKeywords(topic: string): string {
  return `${topic}, ${BASE_KEYWORDS}`;
}

export const SEO_META: Readonly<Record<StaticSeoKey, SeoMeta>> = {
  home: {
    title: 'Internet por fibra óptica en Cúcuta | RYC SAS',
    description:
      'Internet por fibra óptica en Cúcuta y Norte de Santander: planes de 200, 500 y 1000 Mbps, redes, software a la medida y soporte técnico 24/7.',
    path: '/',
    keywords: buildKeywords(
      'planes de internet Cúcuta, internet hogar y empresas, conectividad empresarial, software a la medida',
    ),
  },
  servicios: {
    title: 'Servicios de redes y telecomunicaciones | RYC SAS',
    description:
      'Tendido de fibra óptica, mantenimiento de redes, planos y permisos de postería, cableado estructurado, CCTV y equipos de telecomunicaciones en Cúcuta.',
    path: '/servicios',
    keywords: buildKeywords(
      'tendido de fibra óptica, cableado estructurado, videovigilancia CCTV, mantenimiento de redes, planos de postería',
    ),
    breadcrumbs: [
      { name: 'Inicio', path: '/' },
      { name: 'Servicios', path: '/servicios' },
    ],
  },
  cobertura: {
    title: 'Cobertura en Cúcuta y Norte de Santander | RYC SAS',
    description:
      'Zonas de cobertura de R&C: Cúcuta, Carmen de Nazareth, Cucutilla, Pachelly, Vda. 4 Chorros, Luis Veros, Las Mercedes, Campo 4, Arboledas y La Gabarra.',
    path: '/cobertura',
    keywords: buildKeywords(
      'cobertura internet Cúcuta, internet rural Norte de Santander, municipios con cobertura',
    ),
    breadcrumbs: [
      { name: 'Inicio', path: '/' },
      { name: 'Cobertura', path: '/cobertura' },
    ],
  },
  velocidad: {
    title: 'Test de velocidad de internet | RYC SAS — R&C',
    description:
      'Mide gratis la velocidad real de tu internet: descarga, carga y latencia desde tu navegador. Diagnostica tu conexión de fibra óptica en Cúcuta con R&C.',
    path: '/velocidad',
    keywords: buildKeywords(
      'test de velocidad, medir velocidad de internet, test de velocidad fibra óptica, velocidad de descarga y carga',
    ),
    breadcrumbs: [
      { name: 'Inicio', path: '/' },
      { name: 'Test de Velocidad', path: '/velocidad' },
    ],
  },
  pqrs: {
    title: 'PQRSF: Peticiones, Quejas, Reclamos y Sugerencias | RYC SAS',
    description:
      'Radica tu PQRSF en línea: peticiones, quejas, reclamos, sugerencias y felicitaciones. Canales de atención de R&C Redes y Comunicaciones en Cúcuta.',
    path: '/pqrs',
    keywords: buildKeywords('PQRSF, peticiones quejas reclamos, atención al usuario, servicio al cliente'),
    breadcrumbs: [
      { name: 'Inicio', path: '/' },
      { name: 'PQRSF', path: '/pqrs' },
    ],
  },
};

function truncate(text: string, maxLength = 158): string {
  if (text.length <= maxLength) {
    return text;
  }
  const cut = text.slice(0, maxLength - 1);
  const lastSpace = cut.lastIndexOf(' ');
  return `${cut.slice(0, lastSpace > 80 ? lastSpace : cut.length).trimEnd()}…`;
}

export const LEGAL_SEO: Readonly<Record<string, SeoMeta>> = Object.fromEntries(
  Object.values(LEGAL_PAGES).map((page) => {
    const path = `/${page.slug}`;
    return [
      page.slug,
      {
        title: `${page.title} | RYC SAS`,
        description: truncate(page.lead),
        path,
        keywords: buildKeywords(page.title.toLowerCase()),
        breadcrumbs: [
          { name: 'Inicio', path: '/' },
          { name: page.title, path },
        ],
      } satisfies SeoMeta,
    ];
  }),
);

/** Resuelve los metadatos SEO a partir de la ruta de Angular. */
export function seoForRoute(seoKey?: string, legalSlug?: string): SeoMeta | undefined {
  if (legalSlug && LEGAL_SEO[legalSlug]) {
    return LEGAL_SEO[legalSlug];
  }
  if (seoKey && seoKey in SEO_META) {
    return SEO_META[seoKey as StaticSeoKey];
  }
  return undefined;
}

export const SITE_URL = SITE.url;
