import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { DomSanitizer, type SafeResourceUrl } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';
import { COVERAGE_MAP_URL, COVERAGE_PLACES, SITE } from '../../../core/config/site.config';
import { waLink } from '../../../core/utils/whatsapp';
import { Icon } from '../../../shared/ui/icon/icon';
import { PageHero } from '../../../shared/ui/page-hero/page-hero';

@Component({
  selector: 'app-cobertura',
  imports: [RouterLink, Icon, PageHero],
  templateUrl: './cobertura.html',
  styleUrl: './cobertura.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Cobertura {
  private readonly sanitizer = inject(DomSanitizer);

  protected readonly places = COVERAGE_PLACES;
  protected readonly whatsappUrl = waLink(
    'Hola, quiero saber si hay cobertura de R&C en mi dirección: ',
  );
  protected readonly mapUrl: SafeResourceUrl = this.sanitizer.bypassSecurityTrustResourceUrl(
    COVERAGE_MAP_URL,
  );
  protected readonly phoneDisplay = SITE.whatsappDisplay;
}
