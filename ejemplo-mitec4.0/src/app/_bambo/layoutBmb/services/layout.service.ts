import { inject, Injectable } from '@angular/core';


@Injectable({
  providedIn: 'root'
})
export class LayoutService {

  private readonly _isLocalhost = window.location.hostname === 'localhost' || window.location.hostname === 'https://mitecdevl.tec.mx/';
  isMock = this._isLocalhost;
  perfil = ''
  persona = ''
  correo = ''

  constructor() {
  }





}
