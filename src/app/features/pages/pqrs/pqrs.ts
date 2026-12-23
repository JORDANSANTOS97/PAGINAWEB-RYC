import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SITE } from '../../../core/config/site.config';
import { waLink } from '../../../core/utils/whatsapp';
import { Icon, type IconName } from '../../../shared/ui/icon/icon';
import { PageHero } from '../../../shared/ui/page-hero/page-hero';

interface RequestKind {
  readonly name: string;
  readonly text: string;
}

interface ContactChannel {
  readonly icon: IconName;
  readonly label: string;
  readonly value: string;
  readonly href: string;
  readonly external: boolean;
}

@Component({
  selector: 'app-pqrs',
  imports: [RouterLink, Icon, PageHero],
  templateUrl: './pqrs.html',
  styleUrl: './pqrs.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Pqrs {
  protected readonly site = SITE;

  private readonly whatsappUrl = waLink('Hola, quiero radicar una PQRSF con R&C.');

  protected readonly kinds: readonly RequestKind[] = [
    {
      name: 'Petición',
      text: 'Solicitud de servicios o de información relacionada con los servicios prestados por R&C, o cualquier manifestación del usuario en relación con sus derechos.',
    },
    {
      name: 'Queja',
      text: 'Inconformidad por la actuación o el comportamiento de un funcionario o colaborador de R&C, o por la atención recibida.',
    },
    {
      name: 'Reclamo',
      text: 'Inconformidad relacionada con la prestación del servicio, el contrato, la facturación o la calidad del servicio, con la que buscas una solución.',
    },
    {
      name: 'Sugerencia',
      text: 'Propuesta para mejorar la calidad de los servicios o la atención que presta R&C.',
    },
    {
      name: 'Felicitación',
      text: 'Reconocimiento al buen servicio o a la atención recibida por parte de nuestro equipo.',
    },
  ];

  protected readonly channels: readonly ContactChannel[] = [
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
      label: 'Correo electrónico',
      value: SITE.email,
      href: `mailto:${SITE.email}?subject=${encodeURIComponent('PQRSF — ' + SITE.name)}`,
      external: false,
    },
    {
      icon: 'map-pin',
      label: 'Dirección',
      value: `${SITE.address.street}, ${SITE.address.city}, ${SITE.address.region}`,
      href: 'https://maps.google.com/?q=' + encodeURIComponent(SITE.address.full),
      external: true,
    },
  ];
}
