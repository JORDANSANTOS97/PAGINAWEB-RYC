import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/** Pantalla de carga inicial: fondo blanco, logo transparente y red de nodos con señal. */
@Component({
  selector: 'app-loading-screen',
  templateUrl: './loading-screen.html',
  styleUrl: './loading-screen.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LoadingScreen {
  readonly leaving = input(false);
}
