import { Routes } from '@angular/router';
import { LEGAL_PAGES } from './core/config/legal.data';
import { LEGAL_SEO, SEO_META } from './core/config/seo.data';

export const routes: Routes = [
  {
    path: '',
    title: SEO_META.home.title,
    loadComponent: () => import('./features/home/home').then((m) => m.Home),
    data: { seo: 'home' },
  },
  {
    path: 'servicios',
    title: SEO_META.servicios.title,
    loadComponent: () => import('./features/pages/servicios/servicios').then((m) => m.Servicios),
    data: { seo: 'servicios' },
  },
  {
    path: 'software',
    title: 'Software a la medida | Enlineate',
    loadComponent: () => import('./features/pages/software/software').then((m) => m.Software),
    data: { slug: 'software' },
  },
  {
    path: 'cobertura',
    title: SEO_META.cobertura.title,
    loadComponent: () => import('./features/pages/cobertura/cobertura').then((m) => m.Cobertura),
    data: { seo: 'cobertura' },
  },
  {
    path: 'velocidad',
    title: SEO_META.velocidad.title,
    loadComponent: () => import('./features/pages/velocidad/velocidad').then((m) => m.Velocidad),
    data: { seo: 'velocidad' },
  },
  {
    path: 'pqrs',
    title: SEO_META.pqrs.title,
    loadComponent: () => import('./features/pages/pqrs/pqrs').then((m) => m.Pqrs),
    data: { seo: 'pqrs' },
  },
  ...Object.values(LEGAL_PAGES).map((page) => ({
    path: page.slug,
    title: LEGAL_SEO[page.slug]?.title ?? page.title,
    loadComponent: () =>
      import('./features/pages/legal/legal-page').then((m) => m.LegalPage),
    data: { slug: page.slug },
  })),
  { path: '**', redirectTo: '' },
];
