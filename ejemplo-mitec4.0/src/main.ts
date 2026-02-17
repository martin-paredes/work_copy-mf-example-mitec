import { initFederation as initNativeFederation } from '@angular-architects/native-federation';
import { init as initModuleFederation } from '@module-federation/enhanced/runtime';
import { getShared } from './app/shared/federation-helpers';

(async () => {
  // Step 1: Initialize Native Federation
  //cargamos el mfe2 que es el que contiene al formulario
  await initNativeFederation('/federation.manifest.json');

  // Step 2: Get meta data about libs shared via Native Federation
  const shared = getShared();

  // Step 3: Initialize Module Federation
  //  Remarks: Consider loading this MF config via the fetch API
  initModuleFederation({
    name: 'shell',
    remotes: [
      {
        name: 'mf1-mofe',
        entry: 'http://localhost:4202/remoteEntry.js', // module federation pero con misma version de angular
        type: 'esm',
      },
      {
        name: 'mf2',
        entry: 'http://localhost:4201/remoteEntry.js', // module federation con diferente version de angular
        type: 'esm',
      },
      {
        name: 'angular2',
        entry: 'https://gray-pond-030798810.azurestaticapps.net/remoteEntry.js',
      },
    ],
    // Step 3a: Delegate shared libs from Native Federation
    shared,
  })
    .initializeSharing();

  // Step 4: Delegate to file bootstrapping the SPA
  await import('./bootstrap');
})();
