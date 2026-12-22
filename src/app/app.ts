import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Headercomponent } from './headercomponent/headercomponent';
import { Student } from './student.model';


@Component({
  selector: 'app-root',
  imports: [RouterOutlet ,Headercomponent ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  title="hellow world"

student:Student={
    name :'pradeep',
    age:22,
    designation:'software engineer',
  }
  }

