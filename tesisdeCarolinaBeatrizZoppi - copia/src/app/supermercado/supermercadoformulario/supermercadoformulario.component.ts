import { Component, effect, inject, input, output } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { SupermercadoserviceService } from '../../supermercadoservice.service';
import { Router } from '@angular/router';
import { Supermercado } from '../interface/supermercadointerface';
import { Nav2Component } from '../../nav2/nav2.component';

@Component({
  selector: 'app-supermercadoformulario',
  imports: [ReactiveFormsModule, Nav2Component],
  templateUrl: './supermercadoformulario.component.html',
  styleUrl: './supermercadoformulario.component.css'
})
export class SupermercadoformularioComponent {
 fb = inject(FormBuilder);
  service = inject(SupermercadoserviceService);
  router = inject(Router);
   editando = input(false);
  supermercado = input<Supermercado>();
  editado = output<Supermercado>();

  formulario = this.fb.nonNullable.group({
    iddelapropiacadenadesupermercado: ['', Validators.required],
    supermercadoid: ['', Validators.required],
    nombredelsupermercado: ['', Validators.required],
    sucursalciudad: ['', Validators.required],
    direcciondelsupermercadodondeestaelproducto: ['', Validators.required],
    provincia: ['', Validators.required],
    idsucursal: ['', Validators.required],
    siesmayorista: [false],
    descripcion: ['', Validators.maxLength(500)]
  });

  constructor() {
    effect(() => {
      if (this.editando() && this.supermercado()) {
        this.formulario.patchValue(this.supermercado()!);
      }
    });
  }
  enviarformulario() {
    if (this.formulario.invalid) {
      // Fuerza a Angular a pintar todos los errores en la pantalla
      this.formulario.markAllAsTouched();
      alert('Formulario inválido. Por favor, revisá los campos obligatorios.');
      return;
    }

    const supe = this.formulario.getRawValue();
    if (confirm('¿Desea enviar los datos?')) {
      if (this.editando()) {
        this.service.putsupermercado(this.supermercado()?.id!, supe).subscribe(() => {
          this.router.navigateByUrl('supemecadocatalogo');
          alert('¡Éxito al editar!');
        });
      } else {
        this.service.postsupermercado(supe).subscribe({
          next: () => {
            alert('felicidades aise un nuevo supermercado y fué guardado con éxito');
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


