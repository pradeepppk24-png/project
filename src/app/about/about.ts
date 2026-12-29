import { Component } from '@angular/core';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-about',
  imports: [],
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class About {
  myObservable=new Observable<any>((observer)=>{
    observer.next('hi')
    observer.next('hello')
    observer.next('welcome')
    observer.complete()



  this.myObservable.subscribe({

  next: (value) => {
    console.log(value);
  },

  error: (err) => {
    console.log(err);
  },

  complete: () => {
    console.log('Completed');
  }

});
  })

  
  
}
