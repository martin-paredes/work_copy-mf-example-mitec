import { Component, Input } from '@angular/core';
import { FormularioComponent } from './pages/formulario/formulario.component';
import { BmbThemeComponent } from '@ti-tecnologico-de-monterrey-oficial/ds-ng';
import { connectRouter } from './connect-router';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [BmbThemeComponent, RouterModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
  standalone: true,
})
export class AppComponent {
  @Input() title = 'Native-Federation';
  @Input() subtitle = 'Web Component creado con Angular Elements';

  constructor() {
    connectRouter();

  }
}

