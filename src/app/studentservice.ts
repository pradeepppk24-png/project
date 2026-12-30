import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { StudentsModel } from './models/StudentsModel';

@Injectable({
  providedIn: 'root',
})
export class Studentservice {
  private readonly studentData = inject(HttpClient);

  private readonly apiUrl = '/students.json';

  getStudents(): Observable<StudentsModel[]> {
    return this.studentData.get<StudentsModel[]>(this.apiUrl);
  }
}
