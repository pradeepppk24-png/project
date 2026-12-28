import { Component } from '@angular/core';
import { Productservice } from '../productservice';

@Component({
  selector: 'app-products',
  imports: [],
  templateUrl: './products.html',
  styleUrl: './products.css',
})
export class Products {

  products:string[]=[]
  constructor(private productservice:Productservice){
    this.products=this.productservice.getProducts()
  }
}
