import { Component, inject, signal } from '@angular/core';
import { BmbNotificationCardComponent, IBmbDataAlert } from '@ti-tecnologico-de-monterrey-oficial/ds-ng';
import { LayoutService } from '../../services/layout.service';
import { map, tap } from 'rxjs';

@Component({
  selector: 'app-avisos',
  imports: [BmbNotificationCardComponent],
  templateUrl: './avisos.component.html',
  styleUrl: './avisos.component.scss',
  standalone: true
})
export class AvisosComponent {

  private _layoutService = inject(LayoutService);
  public loading = signal(true);

  data: IBmbDataAlert[] = [
    {
      id: 10, title: 'Alerta 10', description: [{ text: 'Descripción de la alerta 10', type: 'title' },
      { text: 'Descripción de la alerta 10 paragraph', type: 'paragraph' }, { text: 'Descripción de la alerta 10', type: 'button', variant: 'primary' }], date: '19/11/2024', isRead: false, time: '12:00', tags: [{ text: 'tag1', color: 'info' }, { text: 'tag2', color: 'brand' }], type: 'tipo 1', isFavorite: true, isArchived: false
    },
    {
      id: 1, title: 'Alerta 1', description: [{ text: 'Descripción de la alerta 10', type: 'title' },
      { text: 'Descripción de la alerta 10 paragraph', type: 'paragraph' }, { text: 'Descripción de la alerta 10 link', type: 'link', href: 'https://www.google.com' }, { text: 'Descripción de la alerta 10', type: 'button', variant: 'secondary-filled' }], date: '01/11/2024', isRead: false, time: '12:00', type: 'tipo 1', isFavorite: true, isArchived: false
    },
    {
      id: 2, title: 'Alerta 2', description: [{ text: 'Descripción de la alerta 10', type: 'title' },
      { text: 'Descripción de la alerta 10 paragraph', type: 'paragraph' }, { text: 'Descripción de la alerta 10 link', type: 'image', href: 'https://picsum.photos/id/24/200' }], date: '19/11/2024', isRead: true, time: '15:00', type: 'tipo 2', isFavorite: false, isArchived: true
    }]

  advertisement: any = [
    {
      id: 1, title: '',
      description: [
        { text: 'Descripción de la alerta 10 link', type: 'image', href: 'https://picsum.photos/id/28/200' }
      ],
      date: '02/01/2024',
      isRead: true,
      time: '12:00',
      type: 'tipo 1',
      isFavorite: false,
      isArchived: false
    }
  ]


  constructor() {
    this.getNotifications();
  }

  getNotifications() {

  }

  alertEvent(id: any) {
    console.log("evento", id);
  }

}
