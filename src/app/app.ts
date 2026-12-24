import { ChangeDetectorRef, Component } from '@angular/core';
import { OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Fruits } from './fruits/fruits';
import { Product, ProductData } from './products';
import { CommonModule } from '@angular/common';
import { timeout } from 'rxjs';

@Component({
  selector: 'app-root',
  imports: [FormsModule, Fruits, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {

  products: ProductData[] = [];
  loading = true;
  errorMessage = '';

  constructor(
    private productService: Product,
    private changeDetector: ChangeDetectorRef
  ) {}

  ngOnInit() {

    this.productService.getProducts().pipe(timeout({ first: 15000 })).subscribe({
      next: (data) => {
        this.products = data;
        this.errorMessage = '';
        this.loading = false;
        this.changeDetector.markForCheck();
      },
      error: (err) => {
        console.log(err);
        this.errorMessage = err.name === 'TimeoutError'
          ? 'The product request took too long. Check your internet connection and try again.'
          : 'Could not load products. Check your internet connection and the browser console.';
        this.loading = false;
        this.changeDetector.markForCheck();
      }
    });
  }
}
