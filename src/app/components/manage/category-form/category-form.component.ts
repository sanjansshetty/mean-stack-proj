import { Component, inject } from '@angular/core';
import {MatFormFieldModule, MatLabel } from "@angular/material/form-field";
import { MatButton } from "@angular/material/button";
import { MatInput } from '@angular/material/input';
import { FormsModule } from '@angular/forms';
import { CategoryService } from '../../../services/category.service';
import { ActivatedRoute, Router } from '@angular/router';
import { CapitalizePipe } from "../../../capitalize.pipe";

@Component({
  selector: 'app-category-form',
  imports: [MatFormFieldModule, MatLabel, MatButton, MatInput, FormsModule, CapitalizePipe],
  templateUrl: './category-form.component.html',
  styleUrl: './category-form.component.css'
})
export class CategoryFormComponent {
name!:string;
isEdit=false;
route=inject(ActivatedRoute)
router=inject(Router)
id!:string;
categoryService=inject(CategoryService)
add(){
  this.categoryService.addCategory(this.name).subscribe((result:any)=>{
    alert("Category added");
    this.router.navigateByUrl("/admin/categories")
  })
  
}
ngOnInit(){
  this.id=this.route.snapshot.params['id'];
  console.log(this.id);
  if(this.id){
    this.isEdit=true;
    this.categoryService.getCategoryById(this.id).subscribe((result)=>{
      console.log(result);
      this.name=result.name;
    })
  }

}
update(){
    this.categoryService.updateCategoryById(this.id,this.name).subscribe((result:any)=>{
      alert('Item updated');
      this.router.navigateByUrl("admin/categories")
    })
  }
  
}
