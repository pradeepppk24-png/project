import { Component, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-headercomponent',
  imports: [],
  templateUrl: './headercomponent.html',
  styleUrl: './headercomponent.css',
})
export class Headercomponent {
 
  message = new EventEmitter<string>();

  sendMessage() {
    this.message.emit("Hello Parent");
  }
}
