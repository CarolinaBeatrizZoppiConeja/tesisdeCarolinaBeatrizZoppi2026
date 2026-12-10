import { Component, effect, inject, input, output } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { LogueoserviceService } from '../../logueoservice/logueoservice.service';
import { Router } from '@angular/router';
import { Logueo } from '../../logueointerface/logueointerface';

@Component({
  selector: 'app-formulariologueo',
  imports: [ReactiveFormsModule],
  templateUrl: './formulariologueo.component.html',
  styleUrl: './formulariologueo.component.css'
})
export class FormulariologueoComponent {
 fb = inject(FormBuilder)
    formulario2= this.fb.nonNullable.group({
    usuario:['', [Validators.required]],
    contrasenia:['', [Validators.required]],
    nombres:['', [Validators.required]],
    apellidos:['', [Validators.required]],
    direccion:['', [Validators.required]],
    ciudad:['', [Validators.required]],
    provincia:['', [Validators.required]],
    fechadenacimiento:['',[Validators.required]],
    DNI:['', [Validators.required]],
    edad:[0, [Validators.required]],
    telefonocelular:['', [Validators.required]],
    segundocelularopcional:[''],
    correoelectronico:['', [Validators.required]],
    segundocorreoelectronicoopcional:[''],
    esadministrador:[false],
  })

servicio = inject(LogueoserviceService)
  editando = input(false);
  loguear= input<Logueo>();
  editado = output<Logueo>();
  router = inject(Router)
  
  
  constructor() {
    effect(() => {
      if (this.editando() && this.loguear()) {
        this.formulario2.patchValue(this.loguear()!)
      }
    })
  }

  enviarformularioentrar() {
    if (this.formulario2.invalid) {
      alert('formulario invalido');
      return
    }
    const loguee = this.formulario2.getRawValue();
    if (confirm('desea enviar los datos')) {
      if (this.editando()) {
        this.servicio.putlogueo(this.loguear()?.id!,loguee).subscribe(() => {
          this.router.navigateByUrl('catalogologueo');
          alert('exito')

        })
      } else {

        this.servicio.postlogueo(loguee).subscribe({
          next: () => {
            
            alert('usuario guardado');
            this.formulario2.reset();
          },
          error: (e: Error) => {
            alert('e.message')
          }
        })
      }
    }
  }

}
