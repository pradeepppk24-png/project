import { Component, signal } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { About } from './about/about';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, FormsModule , RouterLink,About],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  
}