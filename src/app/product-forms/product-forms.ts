import { Component } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-product-forms',
  imports: [ReactiveFormsModule],
  templateUrl: './product-forms.html',
  styleUrl: './product-forms.css',
})
export class ProductForms {

  name = new FormControl

}
