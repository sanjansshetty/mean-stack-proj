import { Component } from '@angular/core';
import {  inject, ViewChild } from '@angular/core';
import {  MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatSort, MatSortHeader } from '@angular/material/sort';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';

import { MatButton, MatIconButton } from '@angular/material/button';
import { Router, RouterLink } from '@angular/router';
import { ProductService } from '../../../services/product.service';
import { Product } from '../../../types/product';
@Component({
  selector: 'app-products',
  imports: [MatFormFieldModule, MatPaginatorModule, MatTableModule, MatInputModule, MatButton, RouterLink, MatSort,MatSortHeader],
  templateUrl: './products.component.html',
  styleUrl: './products.component.css'
})
export class ProductsComponent {
displayedColumns: string[] = ['_id','name','action'];
dataSource!:MatTableDataSource<Product>;
router=inject(Router);
  @ViewChild(MatPaginator) paginator!:MatPaginator;
  @ViewChild(MatSort) sort!:MatSort;
  productService=inject(ProductService);
  constructor(){
    
      this.dataSource=new MatTableDataSource([] as any);
      console.log(this.dataSource);
    
  }

  ngOnInit(){
    this.getServerData();
  }
  private getServerData(){
    this.productService.getProducts().subscribe((result:any)=>{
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
    this.productService.deleteProduct(id).subscribe((result:any)=>{
      alert('Item deleted')
      this.getServerData();
    })
  }

}
