import { Component, inject } from '@angular/core';
import {
  BmbSidebarComponent,
  SidebarElement,
} from '@ti-tecnologico-de-monterrey-oficial/ds-ng';

@Component({
  selector: 'app-sidebar',
  imports: [BmbSidebarComponent],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.scss',
  standalone: true,
})
export class SidebarComponent {

  elements: SidebarElement[][] = [[
    {
      id: 1,
      icon: 'home',
      title: 'Home',
      link: '/',
    },
   
    {
      id: 2,
      icon: 'school',
      title: 'Module federation with diferrent version',
      link: 'naFe-wc2',
    },
    {
      id: 3,
      icon: 'build',
      title: 'web component Native Federation',
      link: 'naFe-wc1',
    }
  ]];

  constructor() {
  }
}
