import { Component, computed, inject, signal } from '@angular/core';
import { SupermercadoserviceService } from '../../supermercadoservice.service';
import { toSignal } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { Nav2Component } from '../../nav2/nav2.component';

@Component({
  selector: 'app-supermercadocatalogo',
  standalone: true,
  imports: [RouterLink, Nav2Component],
  templateUrl: './supermercadocatalogo.component.html',
  styleUrl: './supermercadocatalogo.component.css'
})
export class SupermercadocatalogoComponent {
  service = inject(SupermercadoserviceService);
  
  // Agregamos initialValue para evitar errores mientras carga el servicio
  supermecados = toSignal(this.service.getsupermercado(), { initialValue: [] });

  // Guarda lo que escribes en el input
  textoInput = signal('');
  // Guarda el término aplicado al hacer clic en Buscar
  supermercadoABuscar = signal('');
  // Controla el orden (true = A-Z, false = Z-A)
  ordenAscendente = signal(true);

  buscar() {
    this.supermercadoABuscar.set(this.textoInput());
  }

  limpiar() {
    this.textoInput.set('');
    this.supermercadoABuscar.set('');
    this.ordenAscendente.set(true);
  }

  cambiarOrden() {
    this.ordenAscendente.update(valor => !valor);
  }

  supermercadosFiltrados = computed(() => {
    const lista = [...this.supermecados()];
    const busqueda = this.supermercadoABuscar().toLowerCase().trim();
    const direccion = this.ordenAscendente() ? 1 : -1;

    // 1. Filtrar por nombre del supermercado
    const filtrados = lista.filter(s =>
      !busqueda || s.nombredelsupermercado.toLowerCase().includes(busqueda)
    );

    // 2. Ordenar primero por nombre del supermercado y luego por provincia
    return filtrados.sort((a, b) => {
      const compNombre = a.nombredelsupermercado.localeCompare(b.nombredelsupermercado);
      if (compNombre !== 0) {
        return compNombre * direccion;
      }
      return a.provincia.localeCompare(b.provincia) * direccion;
    });
  });
}
