import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Productservice {
 getProducts(){
  return ['laptop','mobile','ironbox']
 }
}
