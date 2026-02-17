import { createCustomElement } from '@angular/elements';
import { createApplication } from '@angular/platform-browser';
import { AppComponent } from './app/app.component';
import { NgZone } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app/app.routes';


// Crear la aplicación Angular
(async () => {
    const appRef = await createApplication({
        providers: [
            provideRouter(routes),
            /* your global providers here */
            (globalThis as any)?.ngZone ? { provide: NgZone, useValue: (globalThis as any).ngZone } : [],
        ],
    })

    const customElement = createCustomElement(AppComponent, {
        injector: appRef.injector
    });

    // Registrar el custom element
    customElements.define('angular-app-element', customElement);

})();