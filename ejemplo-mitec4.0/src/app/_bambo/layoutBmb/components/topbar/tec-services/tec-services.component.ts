import { ChangeDetectionStrategy, Component, inject, model, signal, WritableSignal } from '@angular/core';
import { BmbActionMenuComponent, BmbIconComponent, BmbIconItemComponent, BmbItemComponent } from '@ti-tecnologico-de-monterrey-oficial/ds-ng';
import { map, Observable, of } from 'rxjs';
import { AsyncPipe, CommonModule } from '@angular/common';

@Component({
  selector: 'app-tec-services',
  imports: [
    BmbActionMenuComponent,
    BmbItemComponent,
    CommonModule,
  ],
  templateUrl: './tec-services.component.html',
  styleUrl: './tec-services.component.scss',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush

})
export class TecServicesComponent {

  activeTecServices = model(false)
  categories: Array<any> = []
  helpServices: Observable<Array<any>> = of([]);

  public tecservices: WritableSignal<Array<any>> = signal(['Hola', 'hola']);


  ngOnInit() {
  }

  setCategories(services: any) {
    services.forEach((s: any) => {
      if (!this.categories.find(a => a.categoria === s.categoria)) {
        let counter = 0;
        services.forEach((c: any) => {
          if (c.categoria === s.categoria) {
            counter++;
          }
        });
        this.categories.push({
          categoria: s.categoria,
          amount: counter
        });
      }
    });
  }

  open(item: any) {
    window.open(`${item.url}`, '_blank');
  }

}
