import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { MovieService } from '../movie.service';
import { ActivatedRoute, Router } from '@angular/router';

interface Movie{
  id:number;
  name:string;
  bo:number;
}
@Component({
  selector: 'app-movie-collection',
  imports: [CommonModule],
  templateUrl: './movie-collection.component.html',
  styleUrl: './movie-collection.component.css'
})
export class MovieCollectionComponent {
 selectedActor: any = '';
 selectedMovies: any[] = [];
 constructor(private actorService:MovieService,private route:ActivatedRoute){}
 ngOnInit() {
  this.route.queryParams.subscribe(params => {
    this.selectedActor = params['actor'];
    if(this.selectedActor){
    this.actorService.getMovies().subscribe(data => {
      const movieMap = data[0]; // ✅ Access first object in array
        const movies = movieMap[this.selectedActor] as Movie[];
      if(movies){
      this.selectedMovies = movies.sort((a:any, b:any) => b.bo - a.bo);
      console.log(this.selectedMovies)
      }
    });
  }
 });
}
}