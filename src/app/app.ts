import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Carscomponent } from './carscomponent/carscomponent';

@Component({
  selector: 'app-root',
  imports: [CommonModule, Carscomponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

}
