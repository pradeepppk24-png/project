import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Inputconcept } from '../inputconcept/inputconcept';
import { User } from '../user.model';

@Component({
  selector: 'app-counter',
  standalone:true,
  imports: [FormsModule, CommonModule, Inputconcept],
  templateUrl: './counter.html',
  styleUrl: './counter.css',
})
export class Counter {
  user : User={
    name:'pradeep',
    age:22,
    gender:'male'
  }
}