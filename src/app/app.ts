import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Headercomponent } from './headercomponent/headercomponent';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ProductForms } from './product-forms/product-forms';
import { Lifecycle } from './lifecycle/lifecycle';


@Component({
  selector: 'app-root',
  imports: [ProductForms, Lifecycle],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
}

