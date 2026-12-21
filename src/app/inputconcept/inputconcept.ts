import { Component, Input } from '@angular/core';
import { User } from '../user.model';

@Component({
  selector: 'app-inputconcept',
  imports: [],
  templateUrl: './inputconcept.html',
  styleUrl: './inputconcept.css',
})
export class Inputconcept {
  @Input() user!:User;
}
