import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-headercomponent',
  imports: [FormsModule],
  templateUrl: './headercomponent.html',
  styleUrl: './headercomponent.css',
})
export class Headercomponent {

  car=''

  @Output() carsData= new EventEmitter<string>()

  onClick(){
    console.log(this.car)

    this.carsData.emit(this.car)
  }
    
}


  





