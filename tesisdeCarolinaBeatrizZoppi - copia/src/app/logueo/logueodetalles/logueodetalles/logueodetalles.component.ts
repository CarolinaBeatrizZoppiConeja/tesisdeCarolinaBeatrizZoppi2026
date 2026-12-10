import { Component, inject, signal } from '@angular/core';
import { LogueoserviceService } from '../../logueoservice/logueoservice.service';
import { ActivatedRoute, Router } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormulariologueoComponent } from '../../fornulariologueo/formulariologueo/formulariologueo.component';
import { Nav2Component } from '../../../nav2/nav2.component';
import { AuthService } from '../../../nav/service/auth.service';

@Component({
  selector: 'app-logueodetalles',
  imports: [FormulariologueoComponent, Nav2Component],
  templateUrl: './logueodetalles.component.html',
  styleUrl: './logueodetalles.component.css'
})
export class LogueodetallesComponent {
service = inject(LogueoserviceService)
  ruta = inject(ActivatedRoute)
 auth = inject(AuthService);
  id = this.ruta.snapshot.paramMap.get('id');

  logueo = toSignal(this.service.getByIdlogueo(this.id!))
  router=inject(Router)
  

  borrar(){
    this.service.deletelogueo(this.id!).subscribe({
      next:()=>{
        alert('usuario eliminado con exito');
        this.router.navigateByUrl('/logueocatalogo');
      },
      error:(e:Error)=>{alert(e.message)}
    })
  }
  sieseditado=signal(false)
  modificar(){
    this.sieseditado.update(v=> !v)
  }
}


