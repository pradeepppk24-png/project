import { Injectable } from '@angular/core';
import { inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Tasks as TaskRecord } from '../models/tasks';

@Injectable({
  providedIn: 'root',
})
export class Tasks {

  private http = inject(HttpClient);

  loadTasks(): Observable<TaskRecord[]> {
    return this.http.get<TaskRecord[]>('http://localhost:3000/tasks');
  }
}
