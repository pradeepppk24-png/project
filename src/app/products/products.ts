import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-products',
  imports: [FormsModule , CommonModule],
  templateUrl: './products.html',
  styleUrl: './products.css',
})
export class Products {

  http=inject(HttpClient)

  products:any[]=[]

  
  getProducts(){
    this.http.get<any>('https://fakestoreapi.com/products')
    .subscribe((res)=>
    this.products=res 
  )
  
  }



}
