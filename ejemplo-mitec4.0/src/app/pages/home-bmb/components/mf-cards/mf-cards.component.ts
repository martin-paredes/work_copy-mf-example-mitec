import { Component, ViewChild, ElementRef, inject } from '@angular/core';
import { BmbHomeCardComponent, BmbInteractiveIconComponent } from '@ti-tecnologico-de-monterrey-oficial/ds-ng';
import { loadRemoteModule as loadNativeRemote } from '@angular-architects/native-federation';
import { loadRemote as loadModuleRemote } from '@module-federation/enhanced/runtime';
import { Router } from '@angular/router';

@Component({
  selector: 'app-mf-cards',
  imports: [
    BmbHomeCardComponent,
    BmbInteractiveIconComponent
  ],
  templateUrl: './mf-cards.component.html',
  styleUrl: './mf-cards.component.scss',
  standalone: true
})
export class MfCardsComponent {

  @ViewChild('container', { static: false }) container!: ElementRef;
  private route = inject(Router);

  constructor() {

  }

  async ngOnInit() {
    // await loadNativeRemote('mf2', './TarjetaSeguimiento'); // native federation

    const path = ['mf2', 'TarjetaSeguimiento'].join('/'); // module federation
    await loadModuleRemote(path);
    const elementName = 'tarjeta-buscador'; // Define el nombre del elemento
    const root = document.createElement(elementName);
    this.container.nativeElement.appendChild(root);
  }

  onExpandClick() {
    this.route.navigate(['seguimiento/seguimiento-busqueda']);
  }
}
