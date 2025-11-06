import { Component, inject, ViewChild } from '@angular/core';
import {  MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatPaginator, MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatSort, MatSortHeader } from '@angular/material/sort';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { CategoryService } from '../../../services/category.service';
import { MatButton, MatIconButton } from '@angular/material/button';
import { Router, RouterLink } from '@angular/router';
import { Category } from '../../../types/category';
import { DataTableComponent } from "../../../shared/data-table/data-table.component";

@Component({
  selector: 'app-categories',
  // standalone: true,
  imports: [MatFormFieldModule, MatPaginatorModule, MatTableModule, MatInputModule,DataTableComponent],
  templateUrl: './categories.component.html',
  styleUrl: './categories.component.css'
})
export class CategoriesComponent {
displayedColumns: string[] = ['_id','name','action'];
dataSource!:MatTableDataSource<Category>;
router=inject(Router);
  @ViewChild(MatPaginator) paginator!:MatPaginator;
  @ViewChild(MatSort) sort!:MatSort;
  pageSize = 5;
  pageIndex = 0;
  totalLength = 0;
  categoryService=inject(CategoryService);
  constructor(){
    
      this.dataSource=new MatTableDataSource([] as any);
      console.log(this.dataSource);
    
  }

  ngOnInit(){
    this.getServerData();
  }
  getServerData(){
 this.categoryService.getCategories().subscribe((result: Category[]) => {
    this.totalLength = result.length;

    const startIndex = this.pageIndex * this.pageSize;
    const endIndex = startIndex + this.pageSize;
    const pagedData = result.slice(startIndex, endIndex);

    this.dataSource.data = pagedData;
  });
  }
  ngAfterViewInit(){
    this.dataSource.paginator=this.paginator;
    this.dataSource.sort=this.sort;
  }

  handlePageChange(event: PageEvent): void {
    console.log('Page changed:', event);
    this.pageIndex = event.pageIndex;
    this.pageSize = event.pageSize;
    console.log(this.pageIndex,this.pageSize);
    this.getServerData();
    // You can perform server-side pagination here if needed
  }
  // applyFilter(event:Event){
  //   const filterValue=(event.target as HTMLInputElement).value;
  //   this.dataSource.filter=filterValue.trim().toLowerCase();
  //   if(this.dataSource.paginator){
  //     this.dataSource.paginator.firstPage();
  //   }
  // }
  // deleteItem(id:any){
  //   this.categoryService.deleteCategory(id).subscribe((result:any)=>{
  //     alert('Item deleted')
  //     this.getServerData();
  //   })
  // }
  
}
