import { JsonPipe, UpperCasePipe } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-pipilinecomponent',
  imports: [JsonPipe ,UpperCasePipe],
  templateUrl: './pipilinecomponent.html',
  styleUrl: './pipilinecomponent.css',
})
export class Pipilinecomponent {
  cars = ['BMW', 'Audi'];

addCar() {
  this.cars = [...this.cars, 'Benz'];
}
}
