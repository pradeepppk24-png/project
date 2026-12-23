import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-directivescom',
  imports: [CommonModule],
  templateUrl: './directivescom.html',
  styleUrl: './directivescom.css',
})
export class Directivescom {

  day='friday';
  days='monday'

  isshow=signal(true);


  constructor(){
  setTimeout(() => {
      this.isshow.set(false);

  }, 2000);
}
}

