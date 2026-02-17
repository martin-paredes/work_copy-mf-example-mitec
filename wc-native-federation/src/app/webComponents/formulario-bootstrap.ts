import { createCustomElement } from '@angular/elements';
import { createApplication } from '@angular/platform-browser';
import { FormularioComponent } from '../pages/formulario/formulario.component';
import { NgZone } from '@angular/core';
import { ContentComponent } from '../pages/formulario/content/content.component';
import { provideRouter } from '@angular/router';
import { routes } from '../app.routes';
import { HomeComponent } from '../pages/home/home.component';
import { AppComponent } from '../app.component';

// Crear la aplicación Angular específica para el FormularioComponent
(async () => {
    const appRef = await createApplication({
        providers: [
            provideRouter(routes),
            /* your global providers here */
            (globalThis as any)?.ngZone ? { provide: NgZone, useValue: (globalThis as any).ngZone } : [],
        ],
    });

    // Crear el custom element del FormularioComponent
    const formularioComponent = createCustomElement(HomeComponent, {
        injector: appRef.injector
    });


    const contentFormulario = createCustomElement(ContentComponent, {
        injector: appRef.injector
    });

    // Registrar el custom element con un nombre único
    customElements.define('formulario-widget', formularioComponent);
    customElements.define('formulario-content', contentFormulario);

})();

// Exportar el componente para uso en Native Federation
export { FormularioComponent };
