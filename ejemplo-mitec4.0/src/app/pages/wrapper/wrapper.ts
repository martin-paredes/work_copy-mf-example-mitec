import { Component, ElementRef, inject, Input, OnInit } from '@angular/core';
import { loadRemote as loadModuleRemote } from '@module-federation/enhanced/runtime';
import { loadRemoteModule as loadNativeRemote } from '@angular-architects/native-federation';
import { Router } from '@angular/router';


export interface WrapperConfig {
  remoteName: string;
  exposedModule: string;
  elementName: string;
  kind: string;
}

export const initWrapperConfig: WrapperConfig = {
  remoteName: '',
  exposedModule: '',
  elementName: '',
  kind: ''
}

@Component({
  selector: 'app-wrapper',
  imports: [],
  templateUrl: './wrapper.html',
  styleUrl: './wrapper.scss',
  standalone: true
})
export class Wrapper implements OnInit {

  private _router: Router;
  elm: ElementRef;

  // Don't forget to call withComponentInputBinding()
  // in your app.config.ts
  @Input() config = initWrapperConfig;

  constructor() {
    this._router = inject(Router);
    this.elm = inject(ElementRef);
  }

  async ngOnInit() {
    const { exposedModule, remoteName, elementName, kind } = this.config;

    if (kind === 'native') {
      await loadNativeRemote(remoteName, exposedModule);
    }
    else {
      const path = [remoteName, exposedModule].join('/');
      await loadModuleRemote(path);
    }
    const root = document.createElement(elementName);
    this.elm.nativeElement.appendChild(root);


    const customElement = document.querySelector(elementName);
    if (customElement) {
      console.log("Se registra el evento del custom element con el mismo nombre del output del componente expuesto");
      customElement.addEventListener('returnToHome', (event: any) => {
         // event.detail holds the emitted data
         this._router.navigate(['/']);
      });
    }

  }




}
