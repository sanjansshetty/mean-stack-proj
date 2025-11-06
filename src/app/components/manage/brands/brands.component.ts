
import { Component, inject, ViewChild } from '@angular/core';
import {  MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatSort, MatSortHeader } from '@angular/material/sort';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { CategoryService } from '../../../services/category.service';
import { MatButton, MatIconButton } from '@angular/material/button';
import { Router, RouterLink } from '@angular/router';
import { Brand } from '../../../types/brand';
import { BrandService } from '../../../services/brand.service';

@Component({
  selector: 'app-brands',
  imports: [MatFormFieldModule, MatPaginatorModule, MatTableModule, MatInputModule, MatButton, RouterLink, MatSort,MatSortHeader],
  templateUrl: './brands.component.html',
  styleUrl: './brands.component.css'
})
export class BrandsComponent {
displayedColumns: string[] = ['_id','name','action'];
dataSource!:MatTableDataSource<Brand>;
router=inject(Router);
  @ViewChild(MatPaginator) paginator!:MatPaginator;
  @ViewChild(MatSort) sort!:MatSort;
  brandService=inject(BrandService);
  constructor(){
    
      this.dataSource=new MatTableDataSource([] as any);
      console.log(this.dataSource);
    
  }

  ngOnInit(){
    this.getServerData();
  }
  private getServerData(){
    this.brandService.getBrands().subscribe((result:any)=>{
      console.log(result);
      this.dataSource.data=result;
    });
  }
  ngAfterViewInit(){
    this.dataSource.paginator=this.paginator;
    this.dataSource.sort=this.sort;
  }
  applyFilter(event:Event){
    const filterValue=(event.target as HTMLInputElement).value;
    this.dataSource.filter=filterValue.trim().toLowerCase();
    if(this.dataSource.paginator){
      this.dataSource.paginator.firstPage();
    }
  }
  deleteItem(id:any){
    this.brandService.deleteBrand(id).subscribe((result:any)=>{
      alert('Item deleted')
      this.getServerData();
    })
  }
  
}
