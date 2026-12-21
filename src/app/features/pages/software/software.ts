import { ChangeDetectionStrategy, Component } from '@angular/core';
import { Icon } from '../../../shared/ui/icon/icon';
import { PageHero } from '../../../shared/ui/page-hero/page-hero';
import { SectionHeading } from '../../../shared/ui/section-heading/section-heading';

interface SoftwarePlan {
  readonly number: string;
  readonly name: string;
  readonly price: string;
  readonly features: readonly string[];
}

interface VpsPlan {
  readonly id: string;
  readonly name: string;
  readonly discount: string;
  readonly price: string;
  readonly period: string;
  readonly specs: readonly string[];
  readonly mode: string;
  readonly features: readonly string[];
  readonly terms: readonly string[];
}

const SOFTWARE_PLANS: readonly SoftwarePlan[] = [
  {
    number: '01',
    name: 'Plan Esencial',
    price: 'Desde $4.000.000 COP',
    features: [
      'Levantamiento del flujo operativo, base de datos normalizada y arquitectura modular',
      '1 módulo operativo principal a la medida del cuello de botella más urgente',
      'Usuarios, roles y permisos para proteger la información',
      'Panel web responsive (computador y celular) y reportes esenciales exportables',
      'Pruebas, puesta en marcha, capacitación práctica y 30 días de acompañamiento',
      'Documentación técnica completa',
    ],
  },
  {
    number: '02',
    name: 'Plan Profesional',
    price: 'Desde $8.000.000 COP',
    features: [
      'Conecta toda la operación de tu empresa',
      'Todo lo del Plan Esencial',
      'Control financiero: cartera, vencimientos, abonos, costos o liquidaciones',
      'Automatizaciones de notificaciones por WhatsApp o correo',
      'Tablero gerencial en tiempo real y bitácora de auditoría',
      'Capacitación por roles y 60 días de acompañamiento',
    ],
  },
  {
    number: '03',
    name: 'Plan Empresarial',
    price: 'Desde $15.000.000 COP',
    features: [
      'Un ecosistema a medida con automatización e inteligencia artificial 24/7',
      'Todo lo del Plan Profesional',
      'Arquitectura multisede o multiempresa con alta disponibilidad',
      'Integraciones vía API: contabilidad, facturación electrónica, pasarelas de pago, GPS o CRM',
      'Asistentes virtuales 24/7 por WhatsApp',
      'Portales dedicados para clientes corporativos, pacientes o conductores',
      'Documentación técnica completa, capacitación extendida y 90 días de acompañamiento',
    ],
  },
];

const VPS_PLANS: readonly VpsPlan[] = [
  {
    id: 'esencial',
    name: 'VPS Esencial',
    discount: 'Primera compra (-10%)',
    price: '$1.080.000 COP',
    period: '/año',
    specs: ['2 vCPU', '8 GB de RAM', '100 GB NVMe', '8 TB de ancho de banda'],
    mode: 'Compartido (4 a 6 clientes)',
    features: [
      'SSL, copias de seguridad automáticas, monitoreo y soporte',
      'Mantenimiento técnico mientras el VPS esté activo y pagado',
      'Subdominio gratis de enlineate mientras el VPS esté activo y pagado',
    ],
    terms: [
      'Renovación: $1.200.000 COP / año o $2.160.000 COP / 2 años',
      'Primera compra a 2 años: $1.944.000 COP (-10%)',
    ],
  },
  {
    id: 'profesional',
    name: 'VPS Profesional',
    discount: 'Primera compra (-25%)',
    price: '$1.350.000 COP',
    period: '/año',
    specs: ['4 vCPU', '16 GB de RAM', '200 GB NVMe', '16 TB de ancho de banda'],
    mode: 'Compartido (3 a 5 clientes)',
    features: [
      'SSL, copias de seguridad automáticas, monitoreo y soporte',
      'Mantenimiento técnico mientras el VPS esté activo y pagado',
      'Subdominio gratis de enlineate mientras el VPS esté activo y pagado',
    ],
    terms: [
      'Renovación: $1.800.000 COP / año o $3.240.000 COP / 2 años',
      'Primera compra a 2 años: $2.430.000 COP (-25%)',
    ],
  },
  {
    id: 'empresarial',
    name: 'VPS Empresarial',
    discount: 'Primera compra (-50%)',
    price: '$2.250.000 COP',
    period: '/año',
    specs: ['8 vCPU', '32 GB de RAM', '400 GB NVMe', '32 TB de ancho de banda'],
    mode: 'Dedicado (1 cliente exclusivo)',
    features: [
      'SSL, copias de seguridad automáticas, monitoreo y soporte',
      'Mantenimiento técnico mientras el VPS esté activo y pagado',
      'Dominio propio gratis por 1 año (anual o bienal) mientras el VPS esté activo y pagado',
    ],
    terms: [
      'Renovación: $4.500.000 COP / año o $8.100.000 COP / 2 años',
      'Primera compra a 2 años: $4.050.000 COP (-50%)',
    ],
  },
];

const ENLINEATE_FEATURES = [
  'Arquitectura escalable',
  'Diseño centrado en servicios',
  'Stack tecnológico moderno',
  'Seguridad de nivel empresarial',
] as const;

const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Solicitud',
    text: 'Envías el formulario con el nombre de tu empresa y lo que necesitas. Te contactamos en las próximas 24 a 48 horas.',
  },
  {
    number: '02',
    title: 'Diagnóstico',
    text: 'Una sesión de 20 minutos con el arquitecto de software. Revisamos el problema, cómo se trabaja hoy, qué herramientas se usan y qué se puede resolver con software.',
  },
  {
    number: '03',
    title: 'Propuesta',
    text: 'Recibes el alcance, el plan que corresponde y el monto final, ajustado a lo validado en el diagnóstico.',
  },
  {
    number: '04',
    title: 'Inicio',
    text: 'El proyecto empieza con el alcance firmado y el pago inicial confirmado.',
  },
] as const;

@Component({
  selector: 'app-software',
  imports: [Icon, PageHero, SectionHeading],
  templateUrl: './software.html',
  styleUrl: './software.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Software {
  protected readonly plans = SOFTWARE_PLANS;
  protected readonly vpsPlans = VPS_PLANS;
  protected readonly enlineateFeatures = ENLINEATE_FEATURES;
  protected readonly processSteps = PROCESS_STEPS;
  protected readonly cotizarUrl = 'https://enlineate.com/cotizar-software';
}
