import { Component, effect, inject, input, output } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ServiceService } from '../service.service';
import { Productos } from '../interface/i';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Nav2Component } from '../nav2/nav2.component';
@Component({
  selector: 'app-formulario',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule, Nav2Component],
  templateUrl: './formulario.component.html',
  styleUrl: './formulario.component.css'
})
export class FormularioComponent {
  fb = inject(FormBuilder);
  service = inject(ServiceService);
  router = inject(Router);


  editando = input(false);
  productos = input<Productos>();
  editado = output<Productos>();

  formulario = this.fb.nonNullable.group({
    iddelapropiacadenadesupermercado: ['', Validators.required],
    nombredelproducto: ['', Validators.required],
    precio: [0, [Validators.required, Validators.min(1)]],
    categoria: ['', Validators.required],
    marca: ['', Validators.required],
    rubro: ['', Validators.required],
    unidadesporpack: [1, [Validators.required, Validators.min(1)]],
    supermercadoid: ['', Validators.required],
    nombredelsupermercado: ['', Validators.required],
    sucursalciudad: ['', Validators.required],
    direcciondelsupermercadodondeestaelproducto: ['', Validators.required],
    provincia: ['', Validators.required],
    idsucursal: ['', Validators.required],
    siesmayorista: [false],
    unidadesporpackmayorista: [0],
    sihaydescuento: [false],
    descuento: [0, Validators.min(0)],
    porcetajededescuento: [0, [Validators.min(0), Validators.max(99)]],
    preciocondescuento: [0, Validators.min(0)],
    vencimientodeldescuento: [''],
    stock: [0, [Validators.required, Validators.min(0)]],
    descripcion: ['', Validators.maxLength(500)]
  });

  constructor() {
    effect(() => {
      if (this.editando() && this.productos()) {
        this.formulario.patchValue(this.productos()!);
      }
    });
  }
 //m=this.formulario.controls['siesmayorista'].value 
 //d=this.formulario.controls['sihaydescuento'].value
  enviarformulario() {
    if (this.formulario.invalid) {
      // Fuerza a Angular a pintar todos los errores en la pantalla
      this.formulario.markAllAsTouched();
      alert('Formulario inválido. Por favor, revisá los campos obligatorios.');
      return;
    }

    const producto = this.formulario.getRawValue();
    if (confirm('¿Desea enviar los datos?')) {
      if (this.editando()) {
        this.service.putproductos(this.productos()?.id!, producto).subscribe(() => {
          this.router.navigateByUrl('catalogo');
          alert('¡Éxito al editar!');
        });
      } else {
        this.service.postproductos(producto).subscribe({
          next: () => {
            alert('Producto guardado con éxito');
            this.formulario.reset();
          },
          error: (e: Error) => {
            alert('Error al guardar: ' + e.message);
          }
        });
      }
    }
  }
}
