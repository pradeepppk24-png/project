import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-inputoutput',
  imports: [],
  templateUrl: './inputoutput.html',
  styleUrl: './inputoutput.css',
})
export class Inputoutput {
  @Input() name='kumar'
}
