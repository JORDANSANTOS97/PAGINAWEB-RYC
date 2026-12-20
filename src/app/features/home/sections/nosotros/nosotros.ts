import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ENTITIES, METRICS } from '../../../../core/config/site.config';
import { Icon, type IconName } from '../../../../shared/ui/icon/icon';
import { SectionHeading } from '../../../../shared/ui/section-heading/section-heading';

interface Pillar {
  readonly id: string;
  readonly icon: IconName;
  readonly title: string;
  readonly text: string;
}

@Component({
  selector: 'app-nosotros',
  imports: [Icon, SectionHeading],
  templateUrl: './nosotros.html',
  styleUrl: './nosotros.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Nosotros {
  protected readonly metrics = METRICS;
  protected readonly entities = ENTITIES;

  protected readonly pillars: readonly Pillar[] = [
    {
      id: 'somos',
      icon: 'users',
      title: 'Somos',
      text: 'Una empresa comprometida con la conectividad de Cúcuta, Norte de Santander y sus alrededores. Ofrecemos internet confiable, veloz y accesible para comunidades urbanas y rurales, con una infraestructura robusta y un servicio al cliente cercano.',
    },
    {
      id: 'mision',
      icon: 'sparkles',
      title: 'Misión',
      text: 'Conectar hogares y empresas a través de un internet de calidad, brindando una atención cálida y personalizada. Creemos que detrás de cada conexión hay personas, y por eso creamos experiencias digitales confiables que mejoran la vida de nuestra comunidad.',
    },
    {
      id: 'vision',
      icon: 'layers',
      title: 'Visión',
      text: 'Convertirnos en el aliado digital preferido en Norte de Santander, impulsando su transformación con soluciones tecnológicas innovadoras y accesibles que acerquen el futuro digital a cada hogar y empresa.',
    },
  ];
}
