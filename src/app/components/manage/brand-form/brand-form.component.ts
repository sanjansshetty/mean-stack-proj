import { Component, inject } from '@angular/core';
import { BrandService } from '../../../services/brand.service';
import { ActivatedRoute, Router } from '@angular/router';
import { MatFormField, MatFormFieldControl, MatFormFieldModule } from '@angular/material/form-field';
import { FormsModule } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-brand-form',
  imports: [MatFormFieldModule,FormsModule,MatInputModule,CommonModule],
  templateUrl: './brand-form.component.html',
  styleUrl: './brand-form.component.css'
})
export class BrandFormComponent {
name!:string;
isEdit=false;
route=inject(ActivatedRoute)
router=inject(Router)
id!:string;
brandService=inject(BrandService)

 products = [
    { id: 101, name: 'Laptop' },
    { id: 102, name: 'Smartphone' },
    { id: 103, name: 'Tablet' }
  ];

  trackByProductId(index: number, product: any): number {
    return product.id;
  }
add(){
  this.brandService.addBrand(this.name).subscribe((result:any)=>{
    alert("Category added");
    this.router.navigateByUrl("/admin/brands")
  })
  
}
ngOnInit(){
  this.id=this.route.snapshot.params['id'];
  console.log(this.id);
  if(this.id){
    this.isEdit=true;
    this.brandService.getBrandById(this.id).subscribe((result)=>{
      console.log(result);
      this.name=result.name;
    })
  }

}
update(){
    this.brandService.updateBrandById(this.id,this.name).subscribe((result:any)=>{
      alert('Item updated');
      this.router.navigateByUrl("admin/brands")
    })
  }
  
}
