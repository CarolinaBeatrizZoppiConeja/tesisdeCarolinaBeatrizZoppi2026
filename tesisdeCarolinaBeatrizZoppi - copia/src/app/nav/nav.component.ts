/*import { Component, inject, Input, input, OnInit, output, signal, Signal, SimpleChange } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from './service/auth.service';
@Component({
  selector: 'app-nav',
  imports: [RouterModule],
  templateUrl: './nav.component.html',
  styleUrl: './nav.component.css'
})
export class NavComponent implements OnInit{ ngOnInit(): void {
if(localStorage.getItem('token')) {  
this.textbutton='logout'
this.auth.login()
this.router.navigateByUrl('tablero')
}}
entrar3=output()
router=inject(Router)
textbutton:string ='login'
auth=inject(AuthService)
//  formularioentrarvalido = input<boolean>();
/*onloginlogout(){
 if (this.textbutton === 'login' && this.entrar3){
  this.textbutton='logout'
  this.auth.login()
  this.router.navigateByUrl('tablero')
}else{
  this.auth.logout()
  this.textbutton='login'
  this.router.navigateByUrl('entrar')
  localStorage.clear()
}
}
}*/
import { Component, inject } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from './service/auth.service';

@Component({
  selector: 'app-nav',
  standalone: true,
  imports: [RouterModule],
  templateUrl: './nav.component.html',
  styleUrl: './nav.component.css'
})
export class NavComponent {
  router = inject(Router);
  auth = inject(AuthService);

  onloginlogout() {
    if (this.auth.estoylogueado) {
      this.auth.logout();
      this.router.navigateByUrl('entrar');
    } else {
      this.router.navigateByUrl('entrar');
    }
  }
}


