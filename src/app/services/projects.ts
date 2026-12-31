import { Injectable } from '@angular/core';
import { inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Projects as ProjectRecord } from '../models/projects';

@Injectable({
  providedIn: 'root',
})
export class Projects {

  private http = inject(HttpClient);

  loadProjects(): Observable<ProjectRecord[]> {
    return this.http.get<ProjectRecord[]>('http://localhost:3000/projects');
  }
}
