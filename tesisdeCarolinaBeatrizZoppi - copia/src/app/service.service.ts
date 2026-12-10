/*import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Productos } from './interface/i';

@Injectable({
  providedIn: 'root'
})
export class ServiceService {

url='http://localhost:3000/productos'
http=inject(HttpClient)
 getproductos(){
  return this.http.get<Productos[]>(this.url)
 }
getByIdproductos(id:string){
  return this.http.get<Productos>(this.url + '/' + id)
}
postproductos(productos:Productos){
  return this.http.post<Productos>(this.url,productos)
}
putproductos(id:string, producto:Productos){
  return this.http.put<Productos>(`${this.url}/${id}`,producto)
}
deleteproductos(id:string){
  return this.http.delete<Productos>(`${this.url}/${id}`)
}
pathproductos(id:string, producto:Productos | undefined){
  return this.http.patch<Productos>(`${this.url}/${id}`,producto)
}
*/
import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Productos } from './interface/i';

@Injectable({
  providedIn: 'root'
})
export class ServiceService {
  private readonly url = 'http://localhost:3000/productos';
  private readonly url2 = 'http://localhost:3001/productos';
  private readonly http = inject(HttpClient);

  getproductos2() {
    return this.http.get<Productos[]>(this.url2);
  }

  getByIdproductos2(id: string) {
    return this.http.get<Productos>(`${this.url2}/${id}`);
  }
  
  getproductos() {
    return this.http.get<Productos[]>(this.url);
  }

  getByIdproductos(id: string) {
    return this.http.get<Productos>(`${this.url}/${id}`);
  }

  postproductos(productos: Productos) {
    return this.http.post<Productos>(this.url, productos);
  }

  putproductos(id: string, producto: Productos) {
    return this.http.put<Productos>(`${this.url}/${id}`, producto);
  }

  deleteproductos(id: string) {
    return this.http.delete<Productos>(`${this.url}/${id}`);
  }

  pathproductos(id: string, producto: Productos | undefined) {
    return this.http.patch<Productos>(`${this.url}/${id}`, producto);
  }
}


