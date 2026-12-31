import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Logincomponent } from './logincomponent/logincomponent';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, FormsModule, Logincomponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

}