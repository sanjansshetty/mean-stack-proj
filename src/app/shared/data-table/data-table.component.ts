import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output, ViewChild } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatPaginator, MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatSort, MatSortHeader } from '@angular/material/sort';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { RouterLink } from '@angular/router';
import { CategoryService } from '../../services/category.service';

@Component({
  selector: 'app-data-table',
  imports: [MatFormFieldModule, MatPaginatorModule, MatTableModule, MatInputModule, MatButton, RouterLink, MatSort,MatSortHeader,CommonModule],
  templateUrl: './data-table.component.html',
  styleUrl: './data-table.component.css'
})
export class DataTableComponent {
  @Input() title: string = '';
  @Input() titleName:string='';
  @Input() length: number = 0;
  @Input() addLink: string = '';
  @Output() pageChange=new EventEmitter<PageEvent>();
  @Input() pageSizeOptions: number[] = [5, 10, 25,100]; // Options for page size
  @Input() showFirstLastButtons: boolean = true; // Whether to show first/last page buttons
  @Input() routerPrefix: string = '';
  @Input() columnDefs: { key: string; label: string}[] = [];
  @Input() dataSource = new MatTableDataSource<any>();
  @Input() displayedColumns: string[] = [];

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  constructor(private categoryService:CategoryService){}
  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
  }

  private getServerData(){
    this.categoryService.getCategories().subscribe((result:any)=>{
      console.log(result);
      this.dataSource.data=result;
    });
  }

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();
  }

  deleteItem(id: string) {
    this.categoryService.deleteCategory(id).subscribe((result:any)=>{
      alert('Item deleted')
      this.getServerData();
    })
  }

  //   onPageChange(event: PageEvent): void {
  //   this.pageChange.emit(event);
  // }
}
