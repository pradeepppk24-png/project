import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Department } from '../models/department';
import { CollectionStore } from './collection-store';

@Injectable({ providedIn: 'root' })
export class DepartmentService extends CollectionStore<Department> {
  constructor() {
    super(inject(HttpClient), 'departments');
  }

  loadDepartments() {
    return this.load();
  }

  addDepartment(department: Department) {
    return this.create(department);
  }

  updateDepartment(id: string, changes: Partial<Department>) {
    return this.update(id, changes);
  }

  deleteDepartment(id: string) {
    return this.delete(id);
  }
}
