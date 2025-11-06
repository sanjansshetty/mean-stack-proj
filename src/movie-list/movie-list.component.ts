import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { MovieService } from '../movie.service';
import { Router, RouterModule } from '@angular/router';
// interface Actor{
//   id:number;
//   name:string;
// }

// interface Movie{
//   id:number;
//   name:string;
//   boxOffice:number;
// }
@Component({
  selector: 'app-movie-list',
  imports: [CommonModule,RouterModule],
  templateUrl: './movie-list.component.html',
  styleUrl: './movie-list.component.css'
})

export class MovieListComponent {
 private actorService = inject(MovieService);
private router = inject(Router);
  actors: any[] = [];
  selectedMovies: any[] = [];
  selectedActor: string = '';

  ngOnInit() {
    this.actorService.getActors().subscribe(data => this.actors = data);
  }

  selectActor(name: string) {
    this.router.navigate(['/movies'],
      {
        queryParams:{actor:name}
      }
    );
    // this.selectedActor = name;
    // this.actorService.getMovies().subscribe(data => {
    //   this.selectedMovies = data[name].sort((a:any, b:any) => b.bo - a.bo);
    // });
  }
}
