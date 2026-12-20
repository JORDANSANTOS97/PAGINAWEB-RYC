import { SITE } from '../config/site.config';

/** Enlace de WhatsApp con el número corporativo único (+57 318 098 3544). */
export function waLink(texto: string): string {
  return `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(texto)}`;
}

export const WA_DEFAULT_MESSAGE =
  'Hola, vengo de la página web de R&C y quiero información sobre sus servicios.';
