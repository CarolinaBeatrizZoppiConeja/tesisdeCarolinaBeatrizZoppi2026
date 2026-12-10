import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Supermercado } from './supermercado/interface/supermercadointerface';
@Injectable({
  providedIn: 'root'
})
export class SupermercadoserviceService {
url='http://localhost:3000/supermercados'
http=inject(HttpClient)
 getsupermercado(){
  return this.http.get<Supermercado[]>(this.url)
 }
getByIdsupermercado(id:string){
  return this.http.get<Supermercado>(this.url + '/' + id)
}
postsupermercado(supe:Supermercado){
  return this.http.post<Supermercado>(this.url,supe)
}
putsupermercado(id:string, supe:Supermercado){
  return this.http.put<Supermercado>(`${this.url}/${id}`,supe)
}
deletesupermercado(id:string){
  return this.http.delete<Supermercado>(`${this.url}/${id}`)
}

}


