import { RenderMode, ServerRoute } from '@angular/ssr';

/**
 * Todas las rutas públicas se prerenderizan en build (SSG) y se sirven como HTML estático.
 * Angular descubre las rutas estáticas declaradas en app.routes.ts.
 */
export const serverRoutes: ServerRoute[] = [
  {
    path: '**',
    renderMode: RenderMode.Prerender,
  },
];
