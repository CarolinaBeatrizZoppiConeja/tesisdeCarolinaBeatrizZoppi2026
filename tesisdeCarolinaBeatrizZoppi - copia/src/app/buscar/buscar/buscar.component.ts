import { Component, computed, inject, signal } from '@angular/core';
import { Nav2Component } from '../../nav2/nav2.component';
import { ServiceService } from '../../service.service';
import { toSignal } from '@angular/core/rxjs-interop';
import { RouterLink, Router } from '@angular/router';
import { ReactiveFormsModule, FormBuilder } from '@angular/forms';
import { LogueoserviceService } from '../../logueo/logueoservice/logueoservice.service';
import { SupermercadoserviceService } from '../../supermercadoservice.service';
import { Productos } from '../../interface/i';
import { Supermercado } from '../../supermercado/interface/supermercadointerface';
import { Logueo } from '../../logueo/logueointerface/logueointerface';
import { AuthService } from '../../nav/service/auth.service';

@Component({
  selector: 'app-buscar',
  standalone: true,
  imports: [Nav2Component, ReactiveFormsModule, RouterLink],
  templateUrl: './buscar.component.html',
  styleUrl: './buscar.component.css'
})
export class BuscarproductoComponent {
  private fb = inject(FormBuilder);
  private service = inject(ServiceService);
  private servicio = inject(LogueoserviceService);
  private servisio = inject(SupermercadoserviceService);
  private readonly router = inject(Router);
  formulario = this.fb.nonNullable.group({
    buscarproducto: [''],
    buscarrubro: [''],
    buscarusuario: [''],
    buscarsupermercado: ['']
  });

  // Listas originales desde los servicios
  productos = toSignal(this.service.getproductos(), { initialValue: [] as Productos[] });
  usuario = toSignal(this.servicio.getlogueo(), { initialValue: [] as Logueo[] });
  supermecados = toSignal(this.servisio.getsupermercado(), { initialValue: [] as Supermercado[] });

  // Signals de filtros
  productoabuscar = signal('');
  rubroabuscar = signal('');
  usuarioabuscar = signal('');
  supermercadoabuscar = signal('');

  protected readonly orden = signal<'ninguno' | 'producto' | 'rubro' | 'supermercado' | 'usuario' | 'precio'>('ninguno');

  // 1. Productos filtrados y ordenados
  productosFiltrados = computed(() => {
    const lista = [...this.productos()];
    const prod = this.productoabuscar().toLowerCase().trim();
    const rub = this.rubroabuscar().toLowerCase().trim();
    const sup = this.supermercadoabuscar().toLowerCase().trim();

    const filtrados = lista.filter(p => {
      const coincideProd = !prod || p.nombredelproducto.toLowerCase().includes(prod);
      const coincideRub = !rub || p.rubro.toLowerCase().includes(rub);
      const coincideSup = !sup || p.nombredelsupermercado.toLowerCase().includes(sup);
      return coincideProd && coincideRub && coincideSup;
    });

    switch (this.orden()) {
      case 'producto':
        return filtrados.sort((a, b) => a.nombredelproducto.localeCompare(b.nombredelproducto));
      case 'rubro':
        return filtrados.sort((a, b) => a.rubro.localeCompare(b.rubro));
      case 'precio':
        return filtrados.sort((a, b) => Number(a.precio) - Number(b.precio));
      case 'supermercado':
        return filtrados.sort((a, b) => a.nombredelsupermercado.localeCompare(b.nombredelsupermercado));
      default:
        return filtrados;}
  });

  // 2. Supermercados filtrados y ordenados
  supermercadosFiltrados = computed(() => {
    const lista = [...this.supermecados()];
    const sup = this.supermercadoabuscar().toLowerCase().trim();

    const filtrados = lista.filter(s =>
      !sup ||
      s.nombredelsupermercado.toLowerCase().includes(sup) ||
      s.provincia.toLowerCase().includes(sup)
    );

    if (this.orden() === 'supermercado') {
      return filtrados.sort((a, b) => a.nombredelsupermercado.localeCompare(b.nombredelsupermercado

      ));
    }
    return filtrados;
  });

  // 3. Usuarios filtrados y ordenados (busca tanto por usuario como por nombres)
  usuariosFiltrados = computed(() => {
    const lista = [...this.usuario()];
    const usu = this.usuarioabuscar().toLowerCase().trim();

    const filtrados = lista.filter(u =>
      !usu ||
      u.usuario.toLowerCase().includes(usu) ||
      u.nombres.toLowerCase().includes(usu)
    );

    if (this.orden() === 'usuario') {
      return filtrados.sort((a, b) => a.nombres.localeCompare(b.nombres));
    }
    return filtrados;
  });

  // Acciones de búsqueda
  buscarproducto() {
    this.productoabuscar.set(this.formulario.controls.buscarproducto.value);
  }

  buscarrubro() {
    this.rubroabuscar.set(this.formulario.controls.buscarrubro.value);
  }

  buscarusuario() {
    this.usuarioabuscar.set(this.formulario.controls.buscarusuario.value);
  }

  buscarsupermercado() {
    this.supermercadoabuscar.set(this.formulario.controls.buscarsupermercado.value);
  }

  limpiarFiltros() {
    this.formulario.reset();
    this.productoabuscar.set('');
    this.rubroabuscar.set('');
    this.usuarioabuscar.set('');
    this.supermercadoabuscar.set('');
  }

  cambiarOrden(criterio: 'producto' | 'rubro' | 'supermercado' | 'usuario' | 'precio') {
    this.orden.update(actual => actual === criterio ? 'ninguno' : criterio);
  }

  // Método opcional de navegación programática (por si prefieres usarlo en lugar de routerLink)
  verDetalle(tipo: 'productos' | 'supermercados' | 'usuarios', id: string | number) {
    this.router.navigate(['/', tipo, id]);
  }
}
