import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Carslist } from '../carslist/carslist';

@Component({
  selector: 'app-carscomponent',
  imports: [FormsModule, Carslist],
  templateUrl: './carscomponent.html',
  styleUrl: './carscomponent.css',
})
export class Carscomponent {

  carName:string[] = [];
onSubmit() {
  const name=this.carName.trim();

  if(name){
    this.carNames.push(name);
    this.carName=''
  }
}
}


