import { Component, inject, signal } from '@angular/core';
import {
  BmbHomeCardComponent,
  BmbInteractiveIconComponent,
  BmbLayoutDirective,
} from '@ti-tecnologico-de-monterrey-oficial/ds-ng';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-favoritos',
  imports: [
    BmbInteractiveIconComponent,
    BmbHomeCardComponent,
    CommonModule,
    BmbLayoutDirective,
  ],
  templateUrl: './favoritos.component.html',
  styleUrl: './favoritos.component.scss',
  standalone: true
})
export class FavoritosComponent {
  private _router = inject(Router)
  public favoritos = signal<Array<any>>([
    {
      id: 1,
      nombre: 'Service 1',
      icono: 'https://saprodtecportal.blob.core.windows.net/mitec/colaboradores/PublishingImages/servicios_iconos/Talento%20y%20cultura/constancias-icono-blanco%20(1).png',
    } as any,
    {
      id: 2,
      nombre: 'Service 2',
      icono: 'https://saprodtecportal.blob.core.windows.net/mitec/colaboradores/PublishingImages/servicios_iconos/Talento%20y%20cultura/constancias-icono-blanco%20(1).png',
    } as any,
    {
      id: 3,
      nombre: 'Service 3',
      icono: 'https://saprodtecportal.blob.core.windows.net/mitec/colaboradores/PublishingImages/servicios_iconos/Talento%20y%20cultura/constancias-icono-blanco%20(1).png',
    } as any,
    {
      id: 4,
      nombre: 'Service 4',
      icono: 'https://saprodtecportal.blob.core.windows.net/mitec/colaboradores/PublishingImages/servicios_iconos/Talento%20y%20cultura/constancias-icono-blanco%20(1).png',
    } as any,
    {
      id: 5,
      nombre: 'Service 5',
      icono: 'https://saprodtecportal.blob.core.windows.net/mitec/colaboradores/PublishingImages/servicios_iconos/Talento%20y%20cultura/constancias-icono-blanco%20(1).png',
    } as any,
  ])
  isExpanded: boolean = false

  constructor() { }

  ngOnInit(): void { }


  clickService(service: any, serviceId: string) {
    // this._stateService.setStateService(serviceId);
    // this._router.navigateByUrl('/iframe', { state: { title: service.title, id: serviceId } });
  }

  expandCard(card: any, id: string) {
    this._router.navigateByUrl('/servicios', { state: { data: id } });
  }


  open(item: any) {
  }

}
