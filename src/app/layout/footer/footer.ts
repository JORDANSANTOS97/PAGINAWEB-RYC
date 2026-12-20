import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LEGAL_LINKS, SERVICES, SITE } from '../../core/config/site.config';
import { Icon } from '../../shared/ui/icon/icon';
import { Logo } from '../../shared/ui/logo/logo';

@Component({
  selector: 'app-footer',
  imports: [RouterLink, Icon, Logo],
  templateUrl: './footer.html',
  styleUrl: './footer.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Footer {
  protected readonly site = SITE;
  protected readonly services = SERVICES;
  protected readonly legalLinks = LEGAL_LINKS;
  protected readonly year = 2024;

  protected readonly quickLinks = [
    { label: 'Inicio', link: '/', fragment: undefined },
    { label: 'Nosotros', link: '/', fragment: 'nosotros' },
    { label: 'Planes de internet', link: '/', fragment: 'planes' },
    { label: 'Soluciones', link: '/', fragment: 'soluciones' },
    { label: 'Cómo trabajamos', link: '/', fragment: 'proceso' },
    { label: 'Cobertura', link: '/cobertura', fragment: undefined },
    { label: 'Test de velocidad', link: '/velocidad', fragment: undefined },
    { label: 'PQRSF', link: '/pqrs', fragment: undefined },
  ] as const;
}
