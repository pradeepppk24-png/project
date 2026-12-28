import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Headercomponent } from './headercomponent/headercomponent';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Products } from './products/products';


@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Headercomponent, FormsModule, CommonModule, Products],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  cars:string[]=[]


  carNames(car:string){

    this.cars.push(car)
  }
  }

