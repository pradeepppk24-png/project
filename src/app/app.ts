import { Component, signal } from '@angular/core';
import { Counter } from './counter/counter';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [Counter , CommonModule ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

}
