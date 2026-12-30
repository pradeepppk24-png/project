import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Tasks } from '../models/tasks';
import { CollectionStore } from './collection-store';

@Injectable({ providedIn: 'root' })
export class Taskservice extends CollectionStore<Tasks> {
  constructor() {
    super(inject(HttpClient), 'tasks');
  }

  getTasks() {
    return this.records$;
  }

  loadTasks() {
    return this.load();
  }

  addTask(task: Tasks) {
    return this.create(task);
  }

  updateTask(id: string, changes: Partial<Tasks>) {
    return this.update(id, changes);
  }

  deleteTask(id: string) {
    return this.delete(id);
  }
}
