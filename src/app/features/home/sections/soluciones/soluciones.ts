import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  PLANS,
  SOLUTIONS,
  type Plan,
  type Solution,
} from '../../../../core/config/site.config';
import { waLink } from '../../../../core/utils/whatsapp';
import { Icon } from '../../../../shared/ui/icon/icon';
import { SectionHeading } from '../../../../shared/ui/section-heading/section-heading';

interface SolutionView extends Omit<Solution, 'link'> {
  readonly href: string | null;
  readonly internalLink: string | null;
  readonly external: boolean;
}

interface PlanView extends Plan {
  readonly whatsappUrl: string;
}

@Component({
  selector: 'app-soluciones',
  imports: [RouterLink, Icon, SectionHeading],
  templateUrl: './soluciones.html',
  styleUrl: './soluciones.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Soluciones {
  protected readonly solutions: readonly SolutionView[] = SOLUTIONS.map((solution) => {
    const external = solution.external === true || solution.action === 'whatsapp';
    return {
      ...solution,
      href:
        solution.action === 'whatsapp'
          ? waLink('Hola, quiero cotizar conectividad empresarial con R&C.')
          : (solution.link ?? null),
      internalLink: external ? null : (solution.link ?? '/'),
      external,
    };
  });

  protected readonly plans: readonly PlanView[] = PLANS.map((plan) => ({
    ...plan,
    whatsappUrl: waLink(
      `Hola, quiero información del plan ${plan.name} de ${plan.speedMbps} Mbps de R&C.`,
    ),
  }));

  protected readonly empresaUrl = waLink(
    'Hola, quiero asesoría para un plan de conectividad dedicado para mi empresa.',
  );
}
