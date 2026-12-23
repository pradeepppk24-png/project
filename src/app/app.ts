import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Databinding } from './databinding/databinding';
import { Directivescom } from './directivescom/directivescom';
import { Inputoutput } from './inputoutput/inputoutput';

@Component({
  selector: 'app-root',
  standalone:true,
  imports: [RouterOutlet,Databinding , Directivescom , Inputoutput],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  
  names:"pradeep"


}
