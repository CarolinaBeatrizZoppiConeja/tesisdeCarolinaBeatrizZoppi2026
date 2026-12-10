/*import { Injectable,input,Input,signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  estoylogueado:boolean=false;
  login(){
    this.estoylogueado=true;
  }
  logout(){
    this.estoylogueado=false;
  }
}
import { Injectable, signal } from '@angular/core';
import { Logueo } from '../entrar/interfacelogueo'; // Verificá que esta ruta apunte a tu interfaz Logueo
*/
import { Injectable, signal, inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { Logueo } from '../../logueo/logueointerface/logueointerface';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  // Detectamos si estamos en el navegador o en el servidor
  private platformId = inject(PLATFORM_ID);

  usuarioActual = signal<Logueo | null>(this.obtenerUsuarioGuardado());

  get estoylogueado(): boolean {
    return this.usuarioActual() !== null;
  }

  login(usuario: Logueo) {
    this.usuarioActual.set(usuario);
    if (isPlatformBrowser(this.platformId)) {
      localStorage.setItem('usuario_logueado', JSON.stringify(usuario));
      localStorage.setItem('token', '123667aaaaauyuuuuyyu');
    }
  }

  logout() {
    this.usuarioActual.set(null);
    if (isPlatformBrowser(this.platformId)) {
      localStorage.removeItem('usuario_logueado');
      localStorage.removeItem('token');
    }
  }

  private obtenerUsuarioGuardado(): Logueo | null {
    // Solo leemos localStorage si estamos en el navegador
    if (isPlatformBrowser(this.platformId)) {
      const datos = localStorage.getItem('usuario_logueado');
      return datos ? JSON.parse(datos) : null;
    }
    return null;
  }
}
