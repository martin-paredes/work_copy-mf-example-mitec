import { createCustomElement } from '@angular/elements';
import { createApplication } from '@angular/platform-browser';
import { NgZone } from '@angular/core';
import { provideRouter } from '@angular/router';
import { App } from '../app/app';

// Crear la aplicación Angular específica para el FormularioComponent
(async () => {
    const appRef = await createApplication({
        providers: [
            //provideRouter(routes), //. si tienes rutas específicas
            /* your global providers here */
            (globalThis as any)?.ngZone ? { provide: NgZone, useValue: (globalThis as any).ngZone } : [],
        ],
    });

    // Crear el custom element del FormularioComponent

    const app = createCustomElement(App, {
        injector: appRef.injector
    });

    // Registrar el custom element con un nombre único
    customElements.define('native-federation', app);

})();

// Exportar el componente para uso en Native Federation
export { App };
