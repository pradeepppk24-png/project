import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Fruits } from './fruits/fruits';

@Component({
  selector: 'app-root',
  imports: [FormsModule, Fruits],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  

}