import { Component, inject, model, signal } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { BmbNotificationCardComponent, IBmbDataAlert } from '@ti-tecnologico-de-monterrey-oficial/ds-ng';
import { NotifyNotification } from './NotifyNotification.class';
import { EventsService } from '../../services/events.service';

@Component({
  selector: 'app-notifications',
  imports: [
    BmbNotificationCardComponent
  ],
  templateUrl: './notifications.component.html',
  styleUrl: './notifications.component.scss',
  standalone: true
})
export class NotificationsComponent {

  // dependencies
  public dialog = inject(MatDialog)
  private eventsService = inject(EventsService);

  // variables
  public activeNotificationCard = model(false)
  public hasNotifications: any = false
  public numberNotifications: number = 0
  private _sinrespuesta: number = 0;
  public hoy = new Date(Date.now());
  private typeUser = 'Colaborador';
  private idUser: string = 'A000000';
  public loading = signal(true);
  private notifyNotification: NotifyNotification = new NotifyNotification();
  _minotify: any = [];
  notificaciones: Array<any> = []
  private avisos: any[] = [];
  data: IBmbDataAlert[] = []
  advertisement: any = []


  ngOnInit() {

  }

  setFormatNotify() {
    this.notificaciones.forEach((notificacion: any) => {
      const { fecha, hora } = this.notifyNotification.extractDateAndTime(notificacion.fechA_INICIO);
      this.data.push(
        {
          id: notificacion.id,
          title: notificacion.titulo,
          description: [{
            text: 'sdads',
            href: notificacion.url,
            type: 'link',
            event(id) {
              console.log(id);
            },
          }],
          date: fecha,
          isRead: notificacion.Seen,
          time: hora,
          type: 'mitec WEB',
          isFavorite: false,
          isArchived: false
        }
      )
    });
  }




  openAdvertisement(event: any) {
    console.log('Evento de anuncio recibido:', event);
    const currentNotification = this.avisos.find(notif => notif.id === event.id);
    if (currentNotification) {
      console.log(currentNotification);
    }
  }

  alertDetail(event: any) {
    this.eventsService.pauseListener('userNotifications');
    console.log('Evento de detalle de alerta recibido:', event);
  }

  closeAlertDetail(event: any) {
    this.eventsService.resumeListener('userNotifications');
    console.log('Evento de cierre de detalle de alerta recibido');
  }
}
