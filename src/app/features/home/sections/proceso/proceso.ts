import { ChangeDetectionStrategy, Component } from '@angular/core';
import { PROCESS_STEPS } from '../../../../core/config/site.config';
import { Icon } from '../../../../shared/ui/icon/icon';
import { SectionHeading } from '../../../../shared/ui/section-heading/section-heading';

@Component({
  selector: 'app-proceso',
  imports: [Icon, SectionHeading],
  templateUrl: './proceso.html',
  styleUrl: './proceso.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Proceso {
  protected readonly steps = PROCESS_STEPS;
}
