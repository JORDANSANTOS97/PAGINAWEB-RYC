import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SERVICES, SITE, type Service } from '../../../core/config/site.config';
import { WA_DEFAULT_MESSAGE, waLink } from '../../../core/utils/whatsapp';
import { Icon } from '../../../shared/ui/icon/icon';
import { PageHero } from '../../../shared/ui/page-hero/page-hero';

interface ServiceView extends Service {
  readonly number: string;
  readonly whatsappUrl: string;
}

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
    whatsappUrl: waLink(`Hola, quiero cotizar el servicio de ${service.title} con R&C.`),
  }));
}
