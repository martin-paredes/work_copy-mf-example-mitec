import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'body[root]',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  loading = signal(true);
  constructor() { }

  ngOnInit(): void { }

  ngOnDestroy(): void {
    // Detiene la conexión si se destruye este componente (por ej. si se cierra la pestaña).

  }


}
