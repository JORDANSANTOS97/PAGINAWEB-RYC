/**
 * Fuente única de verdad de los datos de R&C Redes y Comunicaciones (RYC SAS).
 * Ningún componente debe escribir teléfonos, enlaces o textos de negocio a mano.
 */

export interface Plan {
  readonly id: string;
  readonly name: string;
  readonly speedMbps: number;
  readonly features: readonly string[];
}

export interface Service {
  readonly id: string;
  readonly title: string;
  readonly tag: string;
  readonly description: string;
}

export interface Solution {
  readonly id: string;
  readonly badge: string;
  readonly title: string;
  readonly description: string;
  readonly image: string;
  readonly imageAlt: string;
  readonly actionLabel: string;
  readonly link?: string;
  readonly fragment?: string;
  readonly external?: boolean;
  readonly action?: 'whatsapp';
}

export interface CoveragePlace {
  readonly name: string;
}

export interface Entity {
  readonly name: string;
  readonly logo: string;
  readonly url: string;
}

export interface Metric {
  readonly value: string;
  readonly label: string;
}

export interface ProcessStep {
  readonly number: string;
  readonly title: string;
  readonly description: string;
}

export interface LegalLink {
  readonly label: string;
  readonly path: string;
  readonly download?: boolean;
}

export const SITE = {
  name: 'RYC SAS',
  brandName: 'R&C Redes y Comunicaciones',
  alternateNames: ['R&C SAS', 'Redes y Comunicaciones', 'R&C Redes y Comunicaciones'],
  url: 'https://ryc-sas.com',
  locale: 'es_CO',
  language: 'es-CO',
  email: 'redesycomunicacionesryc@gmail.com',
  phone: '3180983544',
  phoneDisplay: '318 098 3544',
  phoneTel: '+573180983544',
  whatsapp: '573180983544',
  whatsappDisplay: '+57 318 098 3544',
  address: {
    street: 'Cl. 11 #3-64, Centro Comercial Venecia, Local 120',
    city: 'Cúcuta',
    region: 'Norte de Santander',
    country: 'CO',
    countryName: 'Colombia',
    full: 'Cl. 11 #3-64, Centro Comercial Venecia, Local 120, Cúcuta, Norte de Santander',
  },
  geo: { latitude: 7.8939, longitude: -72.5078 },
  saldoUrl: 'https://clientes.portalinternet.app/saldo/redes-y-comunicaciones-ryc',
  softwareUrl: 'https://enlineate.com/cotizar-software',
  enlineateUrl: 'https://enlineate.com',
  social: {
    facebook: 'https://www.facebook.com/share/1QPXF4XM6a/?mibextid=wwXIfr',
    tiktok: 'https://www.tiktok.com/@redes.y.comunicac2',
  },
  ogImage: '/assets/img/og-ryc.jpg',
} as const;

export const PLANS: readonly Plan[] = [
  {
    id: 'residencial',
    name: 'RESIDENCIAL',
    speedMbps: 200,
    features: [
      'Navegación ilimitada, sin límite de descargas ni consumo',
      'Conectividad por fibra óptica simétrica de 200 Mbps',
    ],
  },
  {
    id: 'plus',
    name: 'PLUS',
    speedMbps: 500,
    features: [
      'Navegación ilimitada, sin límite de descargas ni consumo',
      'Conectividad por fibra óptica simétrica de 500 Mbps',
    ],
  },
  {
    id: 'dedicados',
    name: 'DEDICADOS',
    speedMbps: 1000,
    features: [
      'Navegación ilimitada, sin límite de descargas ni consumo',
      'Conectividad por fibra óptica simétrica de 1000 Mbps',
    ],
  },
];

export const SERVICES: readonly Service[] = [
  {
    id: 'tendido-fibra',
    title: 'Tendido de Fibra Óptica',
    tag: 'Infraestructura',
    description:
      'Instalación profesional de redes de fibra óptica para empresas, operadores y conjuntos residenciales. Garantizamos la más alta velocidad y estabilidad de señal.',
  },
  {
    id: 'mantenimiento-fibra',
    title: 'Mantenimiento y Correctivos en Redes de Fibra Óptica',
    tag: 'Mantenimiento',
    description:
      'Diagnóstico, reparación y mantenimiento preventivo de infraestructuras de fibra óptica existentes. Minimizamos tiempos de inactividad con respuesta rápida.',
  },
  {
    id: 'planos-posteria',
    title: 'Planos y Gestión de Permisos de Postería',
    tag: 'Permisos y documentación',
    description:
      'Elaboración de planos técnicos y gestión integral de permisos ante entidades reguladoras para el uso de postes y ductos en despliegue de redes.',
  },
  {
    id: 'cableado-estructurado',
    title: 'Cableado Estructurado',
    tag: 'Redes LAN',
    description:
      'Diseño e implementación de sistemas de cableado estructurado categorías 5e, 6 y 6A para oficinas, industrias y centros de datos, bajo estándares TIA/EIA.',
  },
  {
    id: 'cctv',
    title: 'Sistemas de Videovigilancia CCTV',
    tag: 'Seguridad electrónica',
    description:
      'Instalación y configuración de sistemas de videovigilancia IP y analógica de alta definición. Monitoreo remoto, grabación en la nube y soporte técnico especializado.',
  },
  {
    id: 'equipos-telecom',
    title: 'Configuración de Equipos de Telecomunicaciones',
    tag: 'Networking',
    description:
      'Configuración y puesta en marcha de routers, switches, OLTs, ONUs, servidores y equipos de transmisión. Optimización de redes para máximo rendimiento.',
  },
];

export const SOLUTIONS: readonly Solution[] = [
  {
    id: 'fibra-hogares',
    badge: 'Hogares',
    title: 'Fibra óptica para tu hogar',
    description:
      'Planes simétricos de 200, 500 y 1000 Mbps con navegación ilimitada, instalación profesional y soporte local.',
    image: '/assets/img/soluciones/fibra-hogares.svg',
    imageAlt: 'Ilustración de una vivienda conectada por fibra óptica',
    actionLabel: 'Ver planes',
    fragment: 'planes',
  },
  {
    id: 'fibra-empresas',
    badge: 'Empresas',
    title: 'Conectividad empresarial',
    description:
      'Enlaces dedicados y fibra óptica para operación continua en empresas, operadores y conjuntos residenciales.',
    image: '/assets/img/soluciones/fibra-empresas.svg',
    imageAlt: 'Ilustración de edificios empresariales conectados a la red',
    actionLabel: 'Cotizar por WhatsApp',
    action: 'whatsapp',
  },
  {
    id: 'infraestructura',
    badge: 'Infraestructura',
    title: 'Redes y planta externa',
    description:
      'Tendido de fibra, planos y permisos de postería, cableado estructurado y videovigilancia CCTV.',
    image: '/assets/img/soluciones/infraestructura.svg',
    imageAlt: 'Ilustración de nodos de red de fibra óptica interconectados',
    actionLabel: 'Ver servicios',
    link: '/servicios',
  },
  {
    id: 'software-medida',
    badge: 'Software',
    title: 'Software a la medida',
    description:
      'Desarrollo web, automatización e inteligencia artificial para tu operación. Cotiza tu proyecto en Enlineate.',
    image: '/assets/img/soluciones/software-medida.svg',
    imageAlt: 'Ilustración de una ventana de código fuente',
    actionLabel: 'Cotizar software',
    link: SITE.softwareUrl,
    external: true,
  },
  {
    id: 'soporte-ti',
    badge: 'Soporte',
    title: 'Soporte técnico y TI',
    description:
      'Configuración de routers, switches, OLTs y equipos de transmisión, con acompañamiento técnico continuo.',
    image: '/assets/img/soluciones/soporte-ti.svg',
    imageAlt: 'Ilustración de un asesor con diadema de soporte técnico',
    actionLabel: 'Contactar',
    fragment: 'contacto',
  },
];

export const COVERAGE_PLACES: readonly CoveragePlace[] = [
  { name: 'Cúcuta' },
  { name: 'Carmen de Nazareth' },
  { name: 'Cucutilla' },
  { name: 'Pachelly' },
  { name: 'Vda. 4 Chorros' },
  { name: 'Luis Veros' },
  { name: 'Las Mercedes' },
  { name: 'Campo 4' },
  { name: 'Arboledas' },
  { name: 'La Gabarra' },
];

export const COVERAGE_MAP_URL =
  'https://www.google.com/maps/d/embed?mid=1-etb0YclrAEopjUGS9ZOgYK-AqzHc6o&ehbc=2E312F';

export const METRICS: readonly Metric[] = [
  { value: '6+', label: 'Líneas de servicio' },
  { value: '100%', label: 'Fibra óptica' },
  { value: '24/7', label: 'Soporte técnico' },
  { value: '3', label: 'Planes: 200, 500 y 1000 Mbps' },
];

export const PROCESS_STEPS: readonly ProcessStep[] = [
  {
    number: '01',
    title: 'Diagnóstico y cobertura',
    description:
      'Confirmamos disponibilidad en tu zona de Cúcuta y Norte de Santander y definimos el plan o solución que necesitas.',
  },
  {
    number: '02',
    title: 'Propuesta a medida',
    description:
      'Recibes una cotización clara del plan o servicio profesional, sin costos ocultos.',
  },
  {
    number: '03',
    title: 'Instalación y configuración',
    description:
      'Nuestro equipo técnico tiende la fibra o la red, configura los equipos y deja todo funcionando.',
  },
  {
    number: '04',
    title: 'Pruebas y soporte',
    description:
      'Realizamos test de velocidad en sitio y te acompañamos con soporte técnico continuo.',
  },
];

/** Entidades oficiales de denuncia (Ley 679 de 2001), no aliados comerciales. */
export const ENTITIES: readonly Entity[] = [
  {
    name: 'Fiscalía General de la Nación',
    logo: '/assets/img/entities/fiscalia.png',
    url: 'https://www.fiscalia.gov.co/colombia/',
  },
  {
    name: 'Policía Nacional',
    logo: '/assets/img/entities/policia.jpeg',
    url: 'https://www.policia.gov.co/',
  },
  {
    name: 'MinTIC',
    logo: '/assets/img/entities/mintic.png',
    url: 'https://www.mintic.gov.co/portal/inicio/',
  },
  {
    name: 'ICBF',
    logo: '/assets/img/entities/bienestar.png',
    url: 'https://www.icbf.gov.co/',
  },
  {
    name: 'Te Protejo',
    logo: '/assets/img/entities/teprotego.jpeg',
    url: 'https://teprotejo.org/',
  },
];

/** Menú legal: Ley 679 de 2001, Ley 1336 de 2009, Ley 1581 de 2012 y régimen de protección al usuario. */
export const LEGAL_LINKS: readonly LegalLink[] = [
  { label: 'Internet Sano', path: '/internet-sano' },
  { label: 'Ley 1336 de 2009', path: '/ley-1336-de-2009' },
  { label: 'Seguridad en la Red', path: '/seguridad-en-la-red' },
  { label: 'Política de Tratamiento de Datos', path: '/tratamiento-de-datos' },
  { label: 'Cómo Llegamos a tu Hogar', path: '/como-llegamos-a-tu-hogar' },
  { label: 'Régimen de Protección del Usuario', path: '/regimen-de-proteccion' },
  { label: 'Modelo de Contrato', path: '/modelo-de-contrato' },
];
