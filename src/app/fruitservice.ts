import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Fruitservice {

  fruits=['apple','mango','pineapple','grapes']


  getFruits(){
    return this.fruits;
  }
}
