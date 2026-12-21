import { Component, signal, computed } from '@angular/core';

import { Student } from './studentmodel';

import { StudentFormComponent } from './studentform/studentform';

import { StudentListComponent } from './studentlist/studentlist';

import { DashboardCardsComponent } from './dashboard/dashboard';
import { Navbar } from './navbar/navbar';

@Component({
  selector: 'app-root',
  standalone: true,

  imports: [
    StudentFormComponent,
    StudentListComponent,
    DashboardCardsComponent,
    Navbar
  ],

  templateUrl: './app.html',
  styleUrl: './app.css'
})

export class AppComponent {

  // Store all students
  students = signal<Student[]>([]);


  // Calculate total students
  totalStudents = computed(() => {
    return this.students().length;
  });


  // Calculate active students
  activeStudents = computed(() => {
    return this.students().filter(
      student => student.status === 'Active'
    ).length;
  });


  // Calculate inactive students
  inactiveStudents = computed(() => {
    return this.students().filter(
      student => student.status === 'Inactive'
    ).length;
  });


  // Add student
  addStudent(student: Student) {

    this.students.update(oldStudents => [
      ...oldStudents,
      student
    ]);

  }


  // Delete student
  deleteStudent(id: number) {

    this.students.update(oldStudents =>
      oldStudents.filter(student => student.id !== id)
    );

  }


  // Change student status
  toggleStudentStatus(id: number) {

    this.students.update(oldStudents =>

      oldStudents.map(student => {

        if (student.id === id) {

          return {
            ...student,
            status: student.status === 'Active'
              ? 'Inactive'
              : 'Active'
          };

        }

        return student;

      })

    );

  }

}
