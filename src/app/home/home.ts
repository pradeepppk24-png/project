import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { inject} from '@angular/core';

@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {

  routes=inject(Router)
  
  onClick(){

    this.routes.navigate(['/products'])

  }

}

