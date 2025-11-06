import { Injectable } from '@angular/core';
import { delay, Observable, of } from 'rxjs';

type Movie = { id: number; name: string; bo: number };

type MovieMap = {
  [key: string]: Movie[];
};
@Injectable({
  providedIn: 'root'
})
export class MovieService {

  getActors() {
    const actors = [
      { id: 1, name: 'SRK' },
      { id: 2, name: 'AK' },
      { id: 3, name: 'AD' }
    ];
    return of(actors).pipe(delay(2000));
  }

  getMovies():Observable<MovieMap[]>  {
    const movies:MovieMap[] = [{
      SRK: [
        { id: 1, name: 'DDLJ', bo: 100 },
        { id: 2, name: 'KKHH', bo: 60 },
        { id: 3, name: 'Dee', bo: 70 }
      ],
      AK: [
        { id: 1, name: 'K', bo: 95 },
        { id: 2, name: 'K2', bo: 96 },
        { id: 3, name: 'K3', bo: 81 }
      ],
      AD: [
        { id: 1, name: 'PKP', bo: 15 },
        { id: 2, name: 'TH', bo: 101 },
        { id: 3, name: 'RC', bo: 22 }
      ]
    }];
    return of(movies).pipe(delay(300));
  }
}
