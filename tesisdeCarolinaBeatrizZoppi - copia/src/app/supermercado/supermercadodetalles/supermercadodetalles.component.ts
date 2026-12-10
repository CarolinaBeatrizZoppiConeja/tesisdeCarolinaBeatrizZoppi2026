import { Component, inject, signal } from '@angular/core';
import { SupermercadoserviceService } from '../../supermercadoservice.service';
import { ActivatedRoute, Router } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { SupermercadoformularioComponent } from '../supermercadoformulario/supermercadoformulario.component';
import { Nav2Component } from '../../nav2/nav2.component';

@Component({
  selector: 'app-supermercadodetalles',
  imports: [SupermercadoformularioComponent,Nav2Component],
  templateUrl: './supermercadodetalles.component.html',
  styleUrl: './supermercadodetalles.component.css'
})
export class SupermercadodetallesComponent {
 service = inject(SupermercadoserviceService)
  ruta = inject(ActivatedRoute)
  router=inject(Router)
  id = this.ruta.snapshot.paramMap.get('id');
  supermercado = toSignal(this.service.getByIdsupermercado(this.id!))
  borrar(){
    this.service.deletesupermercado(this.id!).subscribe({
      next:()=>{
        alert('supermercado eliminado con exito');
        this.router.navigateByUrl('/supermercadocatalogo');
      },
      error:(e:Error)=>{alert(e.message)}
    })
  }
  sieseditado=signal(false)
  modificar(){
    this.sieseditado.update(v => !v)
  }
  


}


