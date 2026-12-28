import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Observables } from './observables/observables';
import { Counter } from './counter/counter';

@Component({
  selector: 'app-root',
  imports: [FormsModule, CommonModule, Observables, Counter],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App{

  receivedName = '';

  getName(name: string) {
    this.receivedName = name;
  }
}



