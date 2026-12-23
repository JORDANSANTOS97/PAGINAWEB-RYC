import { ChangeDetectionStrategy, Component } from '@angular/core';
import { Contacto } from './sections/contacto/contacto';
import { Hero } from './sections/hero/hero';
import { InternetSano } from './sections/internet-sano/internet-sano';
import { Nosotros } from './sections/nosotros/nosotros';
import { Proceso } from './sections/proceso/proceso';
import { Soluciones } from './sections/soluciones/soluciones';

@Component({
  selector: 'app-home',
  imports: [Hero, Nosotros, InternetSano, Soluciones, Proceso, Contacto],
  template: `
    <app-hero />
    <app-nosotros />
    <app-internet-sano />
    <app-soluciones />
    <app-proceso />
    <app-contacto />
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Home {}
