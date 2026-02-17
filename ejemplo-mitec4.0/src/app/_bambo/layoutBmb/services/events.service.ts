import { Injectable, WritableSignal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class EventsService {
  

  constructor() { }

  /**
   * Agrega un listener a un contenedor y emite un valor de falso a un signal 
   * cuando se hace click fuera del contenedor
   * 
   * @param state - Señal al que emitira el valor de falso para ocultar un contenedor se complementa con if
   * @param idElement - Id del contenedor que se ocultara
   * @return void
   */
  setListenerToContainer(state: WritableSignal<boolean>, idElement: string): void {
    setTimeout(() => {
      const userInfo = document.getElementById(idElement)
      const listenerProfile = (event: any) => {
        if ((userInfo && event.target) && !userInfo.contains(event.target)) {
          state.update(() => false)
          document.removeEventListener('click', listenerProfile, true)
        }
      }
      document.addEventListener('click', listenerProfile, true);
    }, 50);
    state.update(value => !value);
  }

}
