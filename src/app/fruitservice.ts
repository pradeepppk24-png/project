import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Fruitservice {

  cars=['BMW','AUDI','BUGGATI','CIVIC']


  CarsData(){
    return this.cars;
  }
}
