import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Databinding } from './databinding/databinding';
import { Directivescom } from './directivescom/directivescom';
import { Inputoutput } from './inputoutput/inputoutput';
import { SignalPractice } from './signal-practice/signal-practice';

@Component({
  selector: 'app-root',
  standalone:true,
  imports: [RouterOutlet, Databinding, Directivescom, Inputoutput, SignalPractice],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  
name=signal('pradeep')

receivedName =''

receiveName(name:string){

  this.receivedName=name

}
quantity = signal(1);

}
