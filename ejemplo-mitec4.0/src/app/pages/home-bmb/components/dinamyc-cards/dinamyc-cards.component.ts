import {
  ChangeDetectionStrategy,
  Component,
  inject,
  input,
  signal,
  ViewChild,
  ViewContainerRef,
  WritableSignal,
} from '@angular/core';
import {
  BmbHomeCardComponent,
  BmbInteractiveIconComponent,
  BmbLayoutDirective,
  BmbLayoutItemDirective,
  BmbTabsComponent,
} from '@ti-tecnologico-de-monterrey-oficial/ds-ng';
import { Router } from '@angular/router';
import { SlicePipe } from '@angular/common';

export interface CardInfo {
  title: string;
  icon: string;
  id: string;
}

@Component({
  selector: 'app-dinamyc-cards',
  imports: [
    BmbHomeCardComponent,
    BmbInteractiveIconComponent,
    BmbLayoutDirective,
    BmbLayoutItemDirective,
    SlicePipe,
  ],
  templateUrl: './dinamyc-cards.component.html',
  styleUrl: './dinamyc-cards.component.scss',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Default,
})
export class DinamycCardsComponent {


  favoriteServices: WritableSignal<any[]> = signal([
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
  ]);
  readonly services = input<CardInfo>({
    title: '',
    icon: '',
    id: '',
  });
  category = input<string>('');


  @ViewChild('dynamicContentContainer', { read: ViewContainerRef })
  dynamicContentContainer!: ViewContainerRef;

  constructor() {

  }

  ngOnInit() {

  }
}
