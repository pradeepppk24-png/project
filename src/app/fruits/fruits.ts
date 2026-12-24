import { Component } from '@angular/core';
import { Fruitservice } from '../fruitservice';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-fruits',
  imports: [CommonModule],
  templateUrl: './fruits.html',
  styleUrl: './fruits.css',
})
export class Fruits {

  carslist : string[]=[]

  constructor(private fruitservice:Fruitservice){
    this.carslist = this.fruitservice.CarsData();
  }
}
