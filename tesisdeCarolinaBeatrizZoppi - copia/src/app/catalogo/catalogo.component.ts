import { Component, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Productos } from '../interface/i';
import { Nav2Component } from '../nav2/nav2.component';
import { ServiceService } from '../service.service';

type CriterioOrden = 'ninguno' | 'producto' | 'rubro' | 'supermercado' | 'precio';

@Component({
  selector: 'app-catalogo',
  standalone: true,
  imports: [RouterLink, ReactiveFormsModule, Nav2Component],
  templateUrl: './catalogo.component.html',
  styleUrl: './catalogo.component.css'
})
export class CatalogoComponent {
  private readonly service = inject(ServiceService);
  private readonly fb = inject(FormBuilder);

  productos = toSignal(this.service.getproductos(), {
    initialValue: [] as Productos[]
  });

  formulario = this.fb.nonNullable.group({
    buscarproducto: [''],
    buscarrubro: [''],
    buscarsupermercado: ['']
  });

  productoabuscar = signal('');
  rubroabuscar = signal('');
  supermercadoabuscar = signal('');
  soloOfertas = signal(false);
  protected readonly orden = signal<CriterioOrden>('ninguno');

  hayFiltrosActivos = computed(
    () =>
      Boolean(
        this.normalizar(this.productoabuscar()) ||
          this.normalizar(this.rubroabuscar()) ||
          this.normalizar(this.supermercadoabuscar()) ||
          this.soloOfertas()
      )
  );

  productosFiltrados = computed(() => {
    const lista = [...this.productos()];
    const prod = this.normalizar(this.productoabuscar());
    const rub = this.normalizar(this.rubroabuscar());
    const sup = this.normalizar(this.supermercadoabuscar());
    const ofertas = this.soloOfertas();

    const filtrados = lista.filter((p) => {
      const coincideProd =
        !prod || this.normalizar(p.nombredelproducto).includes(prod);
      const coincideRub = !rub || this.normalizar(p.rubro).includes(rub);
      const coincideSup =
        !sup || this.normalizar(p.nombredelsupermercado).includes(sup);
      const coincideOferta = !ofertas || p.sihaydescuento === true;

      return coincideProd && coincideRub && coincideSup && coincideOferta;
    });

    return this.ordenarLista(filtrados);
  });

  productosCatalogo = computed(() => this.ordenarLista([...this.productos()]));

  filtrarProducto() {
    this.productoabuscar.set(this.formulario.controls.buscarproducto.value);
  }

  filtrarRubro() {
    this.rubroabuscar.set(this.formulario.controls.buscarrubro.value);
  }

  filtrarSupermercado() {
    this.supermercadoabuscar.set(
      this.formulario.controls.buscarsupermercado.value
    );
  }

  toggleSoloOfertas() {
    this.soloOfertas.update((valor) => !valor);
  }

  limpiarFiltros() {
    this.formulario.reset();
    this.productoabuscar.set('');
    this.rubroabuscar.set('');
    this.supermercadoabuscar.set('');
    this.soloOfertas.set(false);
    this.orden.set('ninguno');
  }

  cambiarOrden(criterio: Exclude<CriterioOrden, 'ninguno'>) {
    this.orden.update((actual) => (actual === criterio ? 'ninguno' : criterio));
  }

  private ordenarLista(lista: Productos[]): Productos[] {
    switch (this.orden()) {
      case 'producto':
        return lista.sort((a, b) =>
          a.nombredelproducto.localeCompare(b.nombredelproducto)
        );
      case 'rubro':
        return lista.sort((a, b) => a.rubro.localeCompare(b.rubro));
      case 'supermercado':
        return lista.sort((a, b) =>
          a.nombredelsupermercado.localeCompare(b.nombredelsupermercado)
        );
      case 'precio':
        return lista.sort(
          (a, b) => this.precioEfectivo(a) - this.precioEfectivo(b)
        );
      default:
        return lista;
    }
  }

  private normalizar(texto: string): string {
    return (texto || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .trim();
  }

  private precioEfectivo(p: Productos): number {
    return p.sihaydescuento && p.preciocondescuento > 0
      ? Number(p.preciocondescuento)
      : Number(p.precio);
  }
}
