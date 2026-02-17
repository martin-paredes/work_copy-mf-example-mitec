import { ChangeDetectionStrategy, Component, inject, OnInit } from '@angular/core';
import { BmbCardContentComponent, BmbChatBarComponent, BmbHomeCardChatComponent, BmbLayoutDirective, BmbLayoutGridDirective, BmbLayoutGridItemDirective, BmbLayoutItemDirective, BmbMediaCardComponent, BmbMultiDotPaginatorComponent, BmbMultiDotPaginatorItemComponent, BmbSoundsCardComponent, IBmbChatMessage } from '@ti-tecnologico-de-monterrey-oficial/ds-ng';
import { ConectaComponent } from './components/conecta/conecta.component';
import { DinamycCardsComponent } from './components/dinamyc-cards/dinamyc-cards.component';
import { ReservaEspaciosComponent } from './components/reserva-espacios/reserva-espacios.component';
import { Router } from '@angular/router';
import { FavoritosComponent } from "./components/favoritos/favoritos.component";
import { MfCardsComponent } from './components/mf-cards/mf-cards.component';

@Component({
  selector: 'app-home',
  imports: [
    BmbMultiDotPaginatorComponent,
    BmbMultiDotPaginatorItemComponent,
    BmbCardContentComponent,
    BmbChatBarComponent,
    ConectaComponent,
    DinamycCardsComponent,
    BmbLayoutDirective,
    BmbLayoutItemDirective,
    BmbLayoutDirective,
    BmbLayoutItemDirective,
    ReservaEspaciosComponent,
    FavoritosComponent,
    BmbSoundsCardComponent,
    MfCardsComponent,
    BmbHomeCardChatComponent

  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
})
export class HomeComponent implements OnInit {

  currentBot = {
    "name": "TecBot",
    "icon": "bot_tecStandar"
  }

  messages: IBmbChatMessage[] = [{
    userProfile: 'asdasdsad',
    isUserMessage: false,
    type: 'text',
    content: {
      text: `¿Hola en qué te puedo ayudar?`
    },
    time: new Date()
  }]



  public favoritosServices: any[] = [];
  private _router = inject(Router);
  public message: string = '';
  public date: string = '';

  constructor() {
    this.message = `¡Bienvenido, Prueba de mitec!`;
    this.date = this.formatDate();
  }

  private formatDate(): string {
    const today = new Date();

    // Arrays para los nombres en español
    const diasSemana = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
    const meses = [
      'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
      'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'
    ];

    const diaSemana = diasSemana[today.getDay()];
    const dia = today.getDate();
    const mes = meses[today.getMonth()];
    const año = today.getFullYear();

    return `${diaSemana} ${dia} ${mes} ${año}`;
  }

  ngOnInit() {

  }

  sendMessage(event: any) {
    console.log(event);
    this._router.navigate(['chatbot'], { state: { message: event } });
  }


  returnToLegacyPortal() {
    localStorage.setItem('useLegacyPortal', 'true');
    window.location.reload();
  }
}
