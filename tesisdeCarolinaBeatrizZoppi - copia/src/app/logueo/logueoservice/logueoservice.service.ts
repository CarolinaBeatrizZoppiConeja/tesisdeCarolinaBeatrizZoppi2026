import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Logueo } from '../logueointerface/logueointerface';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class LogueoserviceService {
url='http://localhost:3000/usuarios'
http=inject(HttpClient)
 getlogueo(){
  return this.http.get<Logueo[]>(this.url)
 }
getByIdlogueo(id:string){
  return this.http.get<Logueo>(this.url + '/' + id)
}
postlogueo(logue:Logueo){
  return this.http.post<Logueo>(this.url,logue)
}
putlogueo(id:string, logue:Logueo){
  return this.http.put<Logueo>(`${this.url}/${id}`,logue)
}
deletelogueo(id:string){
  return this.http.delete<Logueo>(`${this.url}/${id}`)
} 
 iniciarSesion(credenciales: { usuario: string, contrasenia: string }): Observable<any> {
    // Ajusta '/login' según la ruta que tengas configurada en tu servidor
    return this.http.post<any>(`${this.url}`, credenciales);
 }
 getByIdlogueo2(usuario:string){
  return this.http.get<Logueo>(this.url + '/' + usuario)
}
getByIdlogueo3(contrasenia:string){
  return this.http.get<Logueo>(this.url + '/' + contrasenia)
}
}
