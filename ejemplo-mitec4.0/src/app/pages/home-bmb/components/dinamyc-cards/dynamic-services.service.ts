import { inject, Injectable, signal, WritableSignal } from '@angular/core';
import { merge } from 'lodash';
import { filter, mergeMap, of, take } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class DynamicServicesService {


  serviciosCategorias: any = {};

  public serviciosAcordeon = signal({
    favoritos: [] as any[],
    categoriaService: [] as any[],
  });


}
