import { Component, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { LogueoserviceService } from '../../logueoservice/logueoservice.service';
import { Nav2Component } from '../../../nav2/nav2.component';

@Component({
  selector: 'app-logueocatalogo',
  standalone: true,
  imports: [RouterLink, Nav2Component],
  templateUrl: './logueocatalogo.component.html',
  styleUrl: './logueocatalogo.component.css'
})
export class LogueocatalogoComponent {
  service = inject(LogueoserviceService);
  usuarios = toSignal(this.service.getlogueo(), { initialValue: [] });

  textoInput = signal('');
  usuarioabuscar = signal('');
  
  // Controla la dirección del ordenamiento ('asc' = A-Z, 'desc' = Z-A)
  ordenAscendente = signal(true);

  buscar() {
    this.usuarioabuscar.set(this.textoInput());
  }

  limpiar() {
    this.textoInput.set('');
    this.usuarioabuscar.set('');
  }

  // Función que ejecuta el botón Ordenar
  cambiarOrden() {
    this.ordenAscendente.update(valor => !valor);
  }

  usuariosFiltrados = computed(() => {
    const lista = [...this.usuarios()];
    const usu = this.usuarioabuscar().toLowerCase().trim();
    const direccion = this.ordenAscendente() ? 1 : -1;

    // 1. Filtrar solo por usuario
    const filtrados = lista.filter(u =>
      !usu || u.usuario.toLowerCase().includes(usu)
    );

    // 2. Ordenar primero por usuario y después por apellido
    return filtrados.sort((a, b) => {
      const compUsuario = a.usuario.localeCompare(b.usuario);
      if (compUsuario !== 0) {
        return compUsuario * direccion;
      }
      return a.apellidos.localeCompare(b.apellidos) * direccion;
    });
  });
}
