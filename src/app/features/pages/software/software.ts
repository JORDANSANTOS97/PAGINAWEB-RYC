import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Icon } from '../../../shared/ui/icon/icon';
import { PageHero } from '../../../shared/ui/page-hero/page-hero';

const PLANS: { name: string; price: string; features: string[] }[] = [
  {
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

@Component({
  selector: 'app-software',
  imports: [Icon, PageHero],
  templateUrl: './software.html',
  styleUrl: './software.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Software {
  protected readonly plans = PLANS;
  protected readonly cotizarUrl = 'https://enlineate.com/cotizar-software';

  protected readonly enlineateInfo = {
    motto: 'Ponte en línea con Enlineate',
    description:
      'Hacemos software a medida para tu negocio: webs, plataformas, automatizaciones e infraestructura. Analizamos tu problema, lo transformamos en una solución robusta y escalable, y la mantenemos para que crezca contigo.',
    features: [
      'Arquitectura escalable',
      'Diseño centrado en servicios',
      'Stack tecnológico moderno',
      'Seguridad de nivel empresarial',
    ],
  };
}