import { Component, inject } from '@angular/core';
import { BmbMediaCardComponent } from '@ti-tecnologico-de-monterrey-oficial/ds-ng';

@Component({
  selector: 'app-conecta',
  imports: [BmbMediaCardComponent],
  templateUrl: './conecta.component.html',
  styleUrl: './conecta.component.scss',
  standalone: true,
})
export class ConectaComponent {

  protected new: any = {
    Autor: 'Longino.torres',
    Campus: 'Nacional',
    Categoria: 'Arte y Cultura',
    ID: '152646',
    Imagen:
      '/sites/default/files/styles/tarjetas_principal/public/2024-10/asi-se-vive-la-feria-del-libro-monterrey-2024.jpg.webp?itok=COUXwOuV',
    Ruta: '/node/152646',
    Subtitulo: '',
    Titulo:
      'Así es la Feria Internacional del Libro de Monterrey 2024  (video)',
    fecha: '04-10-2024 15:18:03',
    palabrasClave: 'Feria del Libro',
    formatDate: '04 de octubre de 2024',
  };

  urlbase: string = '';

  ngOnInit() {
    this.urlbase = 'https://mitec.tec.mx';

    this.getNews();
  }

  formatDate(dateString: string): string {
    console.log(dateString);
    const [datePart] = dateString.split(' '); // Separar fecha de hora
    const [day, month, year] = datePart.split('-');
    const date = new Date(parseInt(year), parseInt(month) - 1, parseInt(day));

    return new Intl.DateTimeFormat('es-ES', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }).format(date);
  }

  getNews() {

  }
}
