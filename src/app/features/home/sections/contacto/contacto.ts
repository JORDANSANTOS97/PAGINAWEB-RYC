import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SITE } from '../../../../core/config/site.config';
import { WA_DEFAULT_MESSAGE, waLink } from '../../../../core/utils/whatsapp';
import { Icon, type IconName } from '../../../../shared/ui/icon/icon';

interface Channel {
  readonly icon: IconName;
  readonly label: string;
  readonly value: string;
  readonly href: string;
  readonly external: boolean;
}

@Component({
  selector: 'app-contacto',
  imports: [RouterLink, Icon],
  templateUrl: './contacto.html',
  styleUrl: './contacto.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Contacto {
  protected readonly site = SITE;

  private readonly whatsappUrl = waLink(WA_DEFAULT_MESSAGE);

  protected readonly mailUrl = `mailto:${SITE.email}?subject=${encodeURIComponent(
    'Consulta desde la página web de R&C',
  )}`;

  protected readonly channels: readonly Channel[] = [
    {
      icon: 'whatsapp',
      label: 'WhatsApp',
      value: SITE.whatsappDisplay,
      href: this.whatsappUrl,
      external: true,
    },
    {
      icon: 'phone',
      label: 'Teléfono',
      value: SITE.phoneDisplay,
      href: `tel:${SITE.phoneTel}`,
      external: false,
    },
    {
      icon: 'mail',
      label: 'Correo',
      value: SITE.email,
      href: this.mailUrl,
      external: false,
    },
  ];

  protected readonly whatsappCta = this.whatsappUrl;
}
