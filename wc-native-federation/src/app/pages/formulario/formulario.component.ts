import { Component, Input, Output, EventEmitter, inject, output } from '@angular/core';
import { BmbHomeCardComponent, BmbInteractiveIconComponent, BmbLayoutDirective, BmbLayoutItemDirective } from '@ti-tecnologico-de-monterrey-oficial/ds-ng';
import { ContentComponent } from './content/content.component';
import { Router, RouterLink, RouterModule } from "@angular/router";
import { connectRouter } from '../../connect-router';

@Component({
  selector: 'app-formulario',
  imports: [
    ContentComponent,
    RouterLink,
    RouterModule
  ],
  templateUrl: './formulario.component.html',
  styleUrl: './formulario.component.scss',
  standalone: true
})
export class FormularioComponent {

  router = inject(Router);
  // Propiedades de entrada que pueden ser configuradas desde el host
  @Input() title: string = 'Title';
  @Input() subtitle: string = 'Subtitle';
  @Input() isMobile: boolean = false;
  @Input() showRightButton: boolean = true;

  constructor() {
    connectRouter();

  }

}
