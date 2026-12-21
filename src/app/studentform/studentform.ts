import { Component, output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Student } from '../studentmodel';

@Component({
  selector: 'app-studentform',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './studentform.html',
  styleUrl: './studentform.css'
})
export class StudentFormComponent {

  studentName = '';
  email = '';
  age: number | null = null;
  course = '';
  status: 'Active' | 'Inactive' = 'Active';

  addStudent = output<Student>();

  submitForm() {

    if (!this.studentName || !this.email ||
        this.age === null || !this.course) {
      alert('Please fill all fields');
      return;
    }

    const newStudent: Student = {
      id: Date.now(),
      name: this.studentName,
      email: this.email,
      age: this.age,
      course: this.course,
      status: this.status
    };

    this.addStudent.emit(newStudent);

    this.studentName = '';
    this.email = '';
    this.age = null;
    this.course = '';
    this.status = 'Active';
  }
}
