import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SERVICES, SITE, type Service } from '../../../core/config/site.config';
import { WA_DEFAULT_MESSAGE, waLink } from '../../../core/utils/whatsapp';
import { Icon, type IconName } from '../../../shared/ui/icon/icon';
import { PageHero } from '../../../shared/ui/page-hero/page-hero';

interface ServiceView extends Service {
  readonly number: string;
  readonly icon: IconName;
  readonly whatsappUrl: string;
}

const SERVICE_ICONS: Record<string, IconName> = {
  'tendido-fibra': 'wifi',
  'mantenimiento-fibra': 'wrench',
  'planos-posteria': 'file',
  'cableado-estructurado': 'layers',
  cctv: 'camera',
  'equipos-telecom': 'router',
};

@Component({
  selector: 'app-servicios',
  imports: [RouterLink, Icon, PageHero],
  templateUrl: './servicios.html',
  styleUrl: './servicios.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Servicios {
  protected readonly softwareUrl = SITE.softwareUrl;
  protected readonly whatsappUrl = waLink(WA_DEFAULT_MESSAGE);

  protected readonly services: readonly ServiceView[] = SERVICES.map((service, index) => ({
    ...service,
    number: String(index + 1).padStart(2, '0'),
    icon: SERVICE_ICONS[service.id] ?? 'layers',
    whatsappUrl: waLink(`Hola, quiero cotizar el servicio de ${service.title} con R&C.`),
  }));
}
