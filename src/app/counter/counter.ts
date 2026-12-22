import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-counter',
  imports: [CommonModule],
  templateUrl: './counter.html',
  styleUrl: './counter.css',
})
export class Counter {

  name=signal('pradeep')

 fruits=["apple","orange","banana","grapes"];

 onclick(){
  this.name.update(value=>
    value='kumar')
  }

  isActive=true;

 }

