import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-carslist',
  imports: [],
  templateUrl: './carslist.html',
  styleUrl: './carslist.css',
})
export class Carslist {


  @Input() CarNames: string[]= [];
}
