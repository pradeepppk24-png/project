import { Component } from '@angular/core';
import { inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-studentform',
  imports: [ReactiveFormsModule],
  templateUrl: './studentform.html',
  styleUrl: './studentform.css',
})
export class Studentform {

  private fb = inject(FormBuilder);

  registerForm = this.fb.group({

    username: ['', Validators.required],

    email: ['', [
      Validators.required,
      Validators.email
    ]],

    password: ['', [
      Validators.required,
      Validators.minLength(6)
    ]]

  });

  submitForm(): void {
    if (this.registerForm.invalid) {
      this.registerForm.markAllAsTouched();
      return;
    }

    console.log(this.registerForm.value);
  }

}
