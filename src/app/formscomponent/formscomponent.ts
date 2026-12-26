import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { StudentForm } from './studentform-model';

@Component({
  selector: 'app-formscomponent',
  imports: [FormsModule ],
  templateUrl: './formscomponent.html',
  styleUrl: './formscomponent.css',
})
export class Formscomponent {

username = '';
email = '';

submitForm(form: any) {
  console.log(form.value);
}
}