import { Routes } from '@angular/router';
import { Wrapper, WrapperConfig } from '../pages/wrapper/wrapper';
import { startsWith } from './starts-with';
import { loadRemote as loadModuleRemote } from '@module-federation/enhanced/runtime';
import { loadRemoteModule as loadNativeRemote } from '@angular-architects/native-federation';

const Routing_Bmb: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('../pages/home-bmb/home.component').then((m) => m.HomeComponent),
  },
  {
    path: 'mf1-mofe',
    loadComponent: () => loadModuleRemote<any>('mf1-mofe/Component').then(m => m.AppComponent)

  },
  {
    matcher: startsWith("seguimiento"),
    component: Wrapper,
    data: {
      config: {
        kind: 'module',
        remoteName: 'mf2', // alias del microfrontend
        exposedModule: 'TarjetaSeguimiento',
        elementName: 'seccion-buscador',
      } as WrapperConfig,
    },
  },
  {
    matcher: startsWith('naFe-wc1'),
    component: Wrapper,
    data: {
      config: {
        kind: 'native', // tipo de federacion 'module' | 'native'
        remoteName: 'mfe2',
        exposedModule: './FormularioComponent',
        elementName: 'formulario-widget',
      } as WrapperConfig,
    },
  },
  {
    matcher: startsWith('naFe-wc2'),
    component: Wrapper,
    data: {
      config: {
        kind: 'native', // tipo de federacion 'module' | 'native'
        remoteName: 'nafe',
        exposedModule: './Component',
        elementName: 'native-federation',
      } as WrapperConfig,
    },
  }
];

export { Routing_Bmb };
