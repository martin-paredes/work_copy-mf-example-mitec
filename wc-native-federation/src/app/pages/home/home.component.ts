import { Component, EventEmitter, Output, output } from '@angular/core';
import { RouterModule, RouterOutlet } from '@angular/router';
import { connectRouter } from '../../connect-router';
import { BmbHomeCardComponent, BmbInteractiveIconComponent, BmbLayoutDirective, BmbLayoutItemDirective } from '@ti-tecnologico-de-monterrey-oficial/ds-ng';

@Component({
  selector: 'app-home',
  imports: [
    RouterModule,
    BmbHomeCardComponent,
    BmbLayoutDirective,
    BmbLayoutItemDirective,
    BmbInteractiveIconComponent,
  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
  standalone: true
})
export class HomeComponent {

  // eventos de salida para comunicación con el host
  public returnToHome = output<void>() // nueva version
  @Output() closeClicked = new EventEmitter<any>(); // version anterior
  @Output() backClicked = new EventEmitter<any>();

  constructor() {
    connectRouter();
  }

  onClose(event: any) {
    console.log('Close clicked', event);

    this.closeClicked.emit(event);
  }

  onBack(event: any) {
    console.log('Back clicked', event);
    this.backClicked.emit(event);
  }

}
