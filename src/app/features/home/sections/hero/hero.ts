import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Icon } from '../../../../shared/ui/icon/icon';
import { Snowfall } from '../../../../shared/ui/snowfall/snowfall';

@Component({
  selector: 'app-hero',
  imports: [RouterLink, Icon, Snowfall],
  templateUrl: './hero.html',
  styleUrl: './hero.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Hero {}
