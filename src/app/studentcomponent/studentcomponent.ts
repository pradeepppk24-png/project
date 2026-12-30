import { Component, inject, OnInit, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Studentservice } from '../studentservice';
import { StudentsModel } from '../models/StudentsModel';

@Component({
  selector: 'app-studentcomponent',
  imports: [ReactiveFormsModule],
  templateUrl: './studentcomponent.html',
  styleUrl: './studentcomponent.css',
})
export class Studentcomponent implements OnInit {
  studentservice=inject(Studentservice);
  fb=inject(FormBuilder)

  students = signal<StudentsModel[]>([]);

  studentForm = this.fb.group({

    name: ['', Validators.required],

    age: [0, [Validators.required, Validators.min(1)]],

    email: ['', [Validators.required, Validators.email]],

    department: ['', Validators.required],

    course: ['', Validators.required],

    marks: [0, [Validators.min(0), Validators.max(100)]]

  });

  ngOnInit() {

    this.studentservice.getStudents().subscribe({

      next: (data) => {
        this.students.set(data);
        console.log(data);
      },

      error: (err) => {
        console.log(err);
      }

    });

  }

  addStudent() {

    if (this.studentForm.invalid) {
      return;
    }

    const value = this.studentForm.getRawValue();

    const newStudent: StudentsModel = {

      id: Math.max(0, ...this.students().map(s => s.id)) + 1,

      name: value.name ?? '',
      age: Number(value.age),
      email: value.email ?? '',
      department: value.department ?? '',
      course: value.course ?? '',
      marks: Number(value.marks),
      gender: '',
      isActive: true,

    };

    this.students.update(old => [...old, newStudent]);

    this.studentForm.reset({
      name: '',
      age: 0,
      email: '',
      department: '',
      course: '',
      marks: 0
    });

  }

}


