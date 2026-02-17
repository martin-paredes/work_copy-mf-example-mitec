import { ChangeDetectionStrategy, Component } from '@angular/core';
import { BmbHomeCardComponent, BmbInteractiveIconComponent, IBmbInteractiveIconAppearance } from '@ti-tecnologico-de-monterrey-oficial/ds-ng';

@Component({
  selector: 'app-reserva-espacios',
  imports: [
    BmbHomeCardComponent,
    BmbInteractiveIconComponent
  ],
  templateUrl: './reserva-espacios.component.html',
  styleUrl: './reserva-espacios.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true
})
export class ReservaEspaciosComponent {


  buttonClick(event: any) {
    // Handle the button click event
    console.log('Button clicked:', event);

  }
}
