import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Category } from '../types/category';

@Injectable({
  providedIn: 'root'
})
export class CategoryService {
http=inject(HttpClient);
private baseUrl="http://localhost:3000/category"
  constructor() { }

  getCategories(){
    return this.http.get<Category[]>(`${this.baseUrl}`);
  }
  getCategoryById(id:string){
    return this.http.get<Category>(`${this.baseUrl}/`+id)
  }
  addCategory(name:string){
    return this.http.post(`${this.baseUrl}`,{
      name:name
    })
  }
  deleteCategory(id:any){
    return this.http.delete(`${this.baseUrl}/` + id)
  }

  updateCategoryById(id:any,name:string){
    return this.http.put(`${this.baseUrl}/`+ id,{
      name:name
    });
  }
}
