import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Project } from '../models/project';
import { CollectionStore } from './collection-store';

@Injectable({ providedIn: 'root' })
export class ProjectService extends CollectionStore<Project> {
  constructor() {
    super(inject(HttpClient), 'projects');
  }

  getProjects() {
    return this.records$;
  }

  loadProjects() {
    return this.load();
  }

  addProject(project: Project) {
    return this.create(project);
  }

  updateProject(id: string, changes: Partial<Project>) {
    return this.update(id, changes);
  }

  deleteProject(id: string) {
    return this.delete(id);
  }
}
