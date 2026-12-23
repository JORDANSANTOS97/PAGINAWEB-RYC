import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Icon } from '../../../../shared/ui/icon/icon';

@Component({
  selector: 'app-internet-sano',
  imports: [RouterLink, Icon],
  templateUrl: './internet-sano.html',
  styleUrl: './internet-sano.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class InternetSano {}
