import { Component, input, output , model } from '@angular/core';

@Component({
  selector: 'app-inputoutput',
  imports: [],
  templateUrl: './inputoutput.html',
  styleUrl: './inputoutput.css',
})
export class Inputoutput {
  name = input<string>('')
  
  lastName = output<string>()

  sendName(){
    this.lastName.emit('kumar')
  }

  quantity = model(1);

  increase() {
    this.quantity.update(v => v + 1);


  }
}
