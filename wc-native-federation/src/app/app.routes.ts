import { Routes } from '@angular/router';
import { FormularioComponent } from './webComponents/formulario-bootstrap';
import { Formulario2Component } from './pages/formulario2/formulario2.component';

export const routes: Routes = [
    { path: 'naFe-wc1', component: FormularioComponent },
    { path: 'naFe-wc1/f2', component: Formulario2Component },
];
