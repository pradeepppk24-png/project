import { JsonPipe, SlicePipe, UpperCasePipe } from '@angular/common';
import { Component } from '@angular/core';


@Component({
  selector: 'app-childcomponent',
  imports: [ UpperCasePipe , SlicePipe,UpperCasePipe],
  templateUrl: './childcomponent.html',
  styleUrl: './childcomponent.css',
})
export class Childcomponent {

  username = 'Pradeep';

  showMessage() {
    console.log('Child method called!');
  }

carname='bmw'
  changeName(){
    this.carname='rolls royce'
  }


}