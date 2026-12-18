import { Component } from '@angular/core';
import { signal } from '@angular/core';


@Component({
  selector: 'app-counter',
  imports: [],
  templateUrl: './counter.html',
  styleUrl: './counter.css',
})
export class Counter {
  count=signal(0);

  counter(){
    this.count.set(this.count()+1);
  }
}
