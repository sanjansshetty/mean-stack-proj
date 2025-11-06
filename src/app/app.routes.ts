import { Routes } from '@angular/router';
import { MovieCollectionComponent } from '../movie-collection/movie-collection.component';
import { MovieListComponent } from '../movie-list/movie-list.component';
import { CategoriesComponent } from './components/manage/categories/categories.component';
import { CategoryFormComponent } from './components/manage/category-form/category-form.component';
import { BrandFormComponent } from './components/manage/brand-form/brand-form.component';
import { BrandsComponent } from './components/manage/brands/brands.component';
import { ProductsComponent } from './components/manage/products/products.component';
import { ProductFormComponent } from './components/manage/product-form/product-form.component';

export const routes: Routes = [
    // {
    //     path: '',
    //     component: MovieListComponent
    // },
    // {
    //     path: 'movies',
    //     component: MovieCollectionComponent
    // }
    {
        path:"admin/categories",
        component:CategoriesComponent
    },
    {
        path:"admin/categories/add",
        component:CategoryFormComponent
    },
    {
        path:"admin/categories/:id",
        component:CategoryFormComponent
    },



    {
        path:"admin/brands",
        component:BrandsComponent
    },
    {
        path:"admin/brands/add",
        component:BrandFormComponent
    },
    {
        path:"admin/brands/:id",
        component:BrandFormComponent
    },

     {
        path:"admin/products",
        component:ProductsComponent
    },
    {
        path:"admin/products/add",
        component:ProductFormComponent
    },
    {
        path:"admin/products/:id",
        component:ProductFormComponent
    }
];
