/*import { inject } from "@angular/core"
import { AuthService } from "../service/auth.service"
import { Router } from "@angular/router"

export const authguardfn = () =>{

    const authservicio=inject(AuthService)
    const router=inject(Router)
    if(authservicio.estoylogueado || localStorage.getItem('token')){
        localStorage.setItem('token','123667aaaaauyuuuuyyu')
        return true;
    }else{
        router.navigateByUrl('acesodenegado')
        return false;
    }
}*/
import { inject, PLATFORM_ID } from "@angular/core";
import { isPlatformBrowser } from "@angular/common";
import { AuthService } from "../service/auth.service";
import { Router } from "@angular/router";

export const authguardfn = () => {
  const authservicio = inject(AuthService);
  const router = inject(Router);
  const platformId = inject(PLATFORM_ID);

  const tieneToken = isPlatformBrowser(platformId) ? localStorage.getItem('token') : null;

  if (authservicio.estoylogueado || tieneToken) {
    return true;
  } else {
    router.navigateByUrl('acesodenegado');
    return false;
  }
};
