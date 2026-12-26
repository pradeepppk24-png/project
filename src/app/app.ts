import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Observables } from './observables/observables';
import { Formscomponent } from './formscomponent/formscomponent';

@Component({
  selector: 'app-root',
  imports: [FormsModule, CommonModule, Observables, Formscomponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App{



}

