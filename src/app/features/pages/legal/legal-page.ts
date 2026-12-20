import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { map } from 'rxjs';
import { LEGAL_PAGES, type LegalPageData } from '../../../core/config/legal.data';
import { waLink } from '../../../core/utils/whatsapp';
import { Icon } from '../../../shared/ui/icon/icon';
import { PageHero } from '../../../shared/ui/page-hero/page-hero';
import { ResourceList } from '../../../shared/ui/resource-list/resource-list';

/** Plantilla común para las páginas legales: hero + artículo con índice + recursos. */
@Component({
  selector: 'app-legal-page',
  imports: [Icon, PageHero, ResourceList],
  templateUrl: './legal-page.html',
  styleUrl: './legal-page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LegalPage {
  private readonly route = inject(ActivatedRoute);

  private readonly slug = toSignal(
    this.route.data.pipe(map((data) => data['slug'] as string)),
    { initialValue: this.route.snapshot.data['slug'] as string },
  );

  protected readonly page = computed<LegalPageData>(
    () => LEGAL_PAGES[this.slug() as keyof typeof LEGAL_PAGES] ?? LEGAL_PAGES['internet-sano'],
  );

  protected readonly helpUrl = waLink(
    'Hola, tengo una duda sobre la información legal publicada en la página web de R&C.',
  );
}
