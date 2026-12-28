import { Component } from '@angular/core';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-observables',
  imports: [],
  templateUrl: './observables.html',
  styleUrl: './observables.css',
})
export class Observables {}

const data=new Observable((observer)=>{
  observer.next('hello angular')
})

data.subscribe((value)=>{
  console.log(value)

})
