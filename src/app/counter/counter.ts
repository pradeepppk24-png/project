import { Component, EventEmitter, input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-counter',
  imports: [FormsModule],
  templateUrl: './counter.html',
  styleUrl: './counter.css',
})
export class Counter {

@Output() name = new EventEmitter<string>()

changeName(){

  this.name.emit('pradeep')

}


}
