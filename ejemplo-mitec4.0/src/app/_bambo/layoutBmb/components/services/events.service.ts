import { Injectable, WritableSignal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class EventsService {
  private listeners: Map<string, { listener: (event: any) => void, isPaused: boolean }> = new Map();

  constructor() { }

  /**
   * Agrega un listener a un contenedor y emite un valor de falso a un signal 
   * cuando se hace click fuera del contenedor
   * 
   * @param state - Señal al que emitira el valor de falso para ocultar un contenedor se complementa con if
   * @param idElement - Id del contenedor que se ocultara
   * @param position - Posición del elemento
   * @return void
   */
  setListenerToContainer(state: WritableSignal<boolean>, idElement: string, position: number): void {
    // Remover listener anterior si existe
    this.removeListener(idElement);

    setTimeout(() => {
      const userInfo = document.getElementById(idElement);
      const listenerProfile = (event: any) => {
        // Verificar si el listener está pausado
        const listenerData = this.listeners.get(idElement);
        if (listenerData?.isPaused) {
          return;
        }

        if ((userInfo && event.target) && !userInfo.contains(event.target)) {
          state.update(() => false);
          this.removeListener(idElement);
        }
      };

      // Guardar el listener en el Map
      this.listeners.set(idElement, { listener: listenerProfile, isPaused: false });
      document.addEventListener('click', listenerProfile, true);
    }, 50);

    state.update(value => !value);
  }

  /**
   * Pausa el listener para un elemento específico
   * @param idElement - Id del elemento cuyo listener se pausará
   */
  pauseListener(idElement: string): void {
    const listenerData = this.listeners.get(idElement);
    if (listenerData) {
      listenerData.isPaused = true;
    }
  }

  /**
   * Reanuda el listener para un elemento específico
   * @param idElement - Id del elemento cuyo listener se reanudará
   */
  resumeListener(idElement: string): void {
    const listenerData = this.listeners.get(idElement);
    if (listenerData) {
      listenerData.isPaused = false;
    }
  }

  /**
   * Remueve completamente el listener de un elemento
   * @param idElement - Id del elemento cuyo listener se removerá
   */
  removeListener(idElement: string): void {
    const listenerData = this.listeners.get(idElement);
    if (listenerData) {
      document.removeEventListener('click', listenerData.listener, true);
      this.listeners.delete(idElement);
    }
  }

  /**
   * Pausa todos los listeners activos
   */
  pauseAllListeners(): void {
    this.listeners.forEach(listenerData => {
      listenerData.isPaused = true;
    });
  }

  /**
   * Reanuda todos los listeners pausados
   */
  resumeAllListeners(): void {
    this.listeners.forEach(listenerData => {
      listenerData.isPaused = false;
    });
  }
}