import { Component, inject, signal, WritableSignal } from '@angular/core';
import {
  BmbTopBarComponent,
  BmbActionMenuComponent,
  BmbIconComponent,
  IUserInformation,
  BmbThemeComponent,
  BmbItemComponent,
  BmbRadialComponent,
} from '@ti-tecnologico-de-monterrey-oficial/ds-ng';
import { EventsService } from '../services/events.service';
import { CommonModule } from '@angular/common';
import { LayoutService } from '../../services/layout.service';
import { environment } from '../../../../../environments/environment';
import { ProfileCollaboratorComponent } from './profile-collaborator/profile-collaborator.component';
import { TecServicesComponent } from './tec-services/tec-services.component';
import { NotificationsComponent } from './notifications/notifications.component';

@Component({
  selector: 'app-topbar',
  imports: [
    BmbTopBarComponent,
    BmbActionMenuComponent,
    NotificationsComponent,
    CommonModule,
    BmbThemeComponent,
    ProfileCollaboratorComponent,
    TecServicesComponent,
    BmbItemComponent,
    BmbRadialComponent,
    BmbIconComponent,
  ],
  templateUrl: './topbar.component.html',
  styleUrl: './topbar.component.scss',
  standalone: true,
})
export class TopbarComponent {
  //eventos para userProfile
  activeRoleProfile: WritableSignal<boolean> = signal(false);
  activeTecServices: WritableSignal<boolean> = signal(false);
  activeNotificationCard: WritableSignal<boolean> = signal(false);
  activeProfile: WritableSignal<boolean> = signal(false);

  private _eventsService = inject(EventsService);
  private _layoutService = inject(LayoutService);


  public UserInformation = signal<IUserInformation>({
    name: 'Prueba demo',
    image: environment.idDigital.userPhotoDefault,
    role: 'Demo Role',
  });

  constructor() {
    let matricula = 'A000000';
    let typeUser = 'Colaborador';
  }


  alertCLick() {
    console.log('click alert');
    this._eventsService.setListenerToContainer(
      this.activeNotificationCard,
      'userNotifications',
      0
    );
  }

  changeProfile() {
    this._eventsService.setListenerToContainer(
      this.activeRoleProfile,
      'userProfiles',
      0
    );
  }

  clickTecservices() {
    this._eventsService.setListenerToContainer(
      this.activeTecServices,
      'TecServices',
      0
    );
  }

  dropdownPosition: WritableSignal<{
    top: number;
    left: number;
    right?: number;
  }> = signal({ top: 0, left: 0 });

  profileImageClick(event: any) {
    // Activar el dropdown
    this._eventsService.setListenerToContainer(
      this.activeProfile,
      'userInfo',
      0
    );
  }

  change($event: any) {
    // Handle change event
  }

  onKeyDown($event: KeyboardEvent) {
    // Handle key down event
  }

  ngOnDestroy() { }
}
