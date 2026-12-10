



import { Component, inject, signal, computed } from '@angular/core';
import { FormularioComponent } from '../formulario/formulario.component';
import { ActivatedRoute, Router } from '@angular/router'; // CORREGIDO: Router desde Angular
import { ServiceService } from '../service.service';
import { toSignal } from '@angular/core/rxjs-interop';
import { Nav2Component } from '../nav2/nav2.component';

@Component({
  selector: 'app-detalles',
  imports: [FormularioComponent, Nav2Component],
  templateUrl: './detalles.component.html',
  styleUrl: './detalles.component.css'
})

export class DetallesComponent {
  service = inject(ServiceService)
  ruta = inject(ActivatedRoute)
  router=inject(Router)
  id = this.ruta.snapshot.paramMap.get('id');
  productos = toSignal(this.service.getByIdproductos(this.id!))
  link=this.service.pathproductos(this.id!,this.productos())
  //link = computed(() => this.service.pathproductos(this.id!, this.productos()));
 
  
  borrar(){
    this.service.deleteproductos(this.id!).subscribe({
      next:()=>{
        alert('producto eliminado con exito');
        this.router.navigateByUrl('/catalogo');
      },
      error:(e:Error)=>{alert(e.message)}
    })
  }
  sieseditado=signal(false)
  modificar(){
    this.sieseditado.update(v => !v)
  }
  


}
