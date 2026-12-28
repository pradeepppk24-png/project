import { Component, computed, signal } from '@angular/core';
import { effect } from '@angular/core';

@Component({
  selector: 'app-signal-practice',
  imports: [],
  templateUrl: './signal-practice.html',
  styleUrl: './signal-practice.css',
})
export class SignalPractice {

  count = signal(0);

  constructor() {

    effect(() => {
      console.log("Count changed:", this.count());
    });

  }

  increment() {
    this.count.update(value => value + 1);
  }
}


