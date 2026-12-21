import { Component, input, output } from '@angular/core';
import { Student } from '../studentmodel';

@Component({
  selector: 'app-studentlist',
  standalone: true,
  imports: [],
  templateUrl: './studentlist.html',
  styleUrl: './studentlist.css'
})
export class StudentListComponent {

  students = input<Student[]>([]);

  deleteStudent = output<number>();

  changeStatus = output<number>();

  removeStudent(id: number) {
    this.deleteStudent.emit(id);
  }

  toggleStatus(id: number) {
    this.changeStatus.emit(id);
  }
}
