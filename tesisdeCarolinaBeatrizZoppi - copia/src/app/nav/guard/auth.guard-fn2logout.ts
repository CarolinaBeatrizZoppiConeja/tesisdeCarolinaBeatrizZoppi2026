
/*export const authguardfnlogout = () =>{
    const router=inject(Router)
    if(!localStorage.getItem('token')){
        return true;
    }else{
        router.navigateByUrl('entrar')
        return false;
    }
}*/
import { inject, PLATFORM_ID } from "@angular/core";
import { isPlatformBrowser } from "@angular/common";
import { Router } from "@angular/router";

export const authguardfnlogout = () => {
  const router = inject(Router);
  const platformId = inject(PLATFORM_ID);

  const tieneToken = isPlatformBrowser(platformId) ? localStorage.getItem('token') : null;

  if (!tieneToken) {
    return true;
  } else {
    router.navigateByUrl('entrar');
    return false;
  }
};
