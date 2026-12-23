import { Component, signal , ViewChild } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Childcomponent } from './childcomponent/childcomponent';
import { Pipilinecomponent } from './pipilinecomponent/pipilinecomponent';
import { Lifecyle } from './lifecyle/lifecyle';


@Component({
  selector: 'app-root',
  imports: [RouterOutlet, FormsModule, CommonModule, Childcomponent, Pipilinecomponent , Lifecyle],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  @ViewChild(Childcomponent)
  child!: Childcomponent;

  getChildData() {
    console.log(this.child.username);

    this.child.showMessage();
  }

  imgage='https://picsum.photos/200/300'
}



