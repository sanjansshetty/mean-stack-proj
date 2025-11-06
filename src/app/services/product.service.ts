import { HttpClient } from '@angular/common/http';
import { inject, Injectable, model } from '@angular/core';
import { Product } from '../types/product';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

 http=inject(HttpClient);
private baseUrl="http://localhost:3000/product"
  constructor() { }

  getProducts(){
    return this.http.get<Product[]>(`${this.baseUrl}`);
  }
  getProductById(id:string){
    return this.http.get<Product>(`${this.baseUrl}/`+id)
  }
  addProduct(name:string){
    return this.http.post(`${this.baseUrl}`,model);
  }
  deleteProduct(id:any){
    return this.http.delete(`${this.baseUrl}/` + id)
  }

  updateProductById(id:any,name:string){
    return this.http.put(`${this.baseUrl}/`+ id,model);
  }
}
