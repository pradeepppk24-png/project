import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { EmployeeModels } from '../models/employee';
import { CollectionStore } from './collection-store';

@Injectable({ providedIn: 'root' })
export class Employee extends CollectionStore<EmployeeModels> {
  constructor() {
    super(inject(HttpClient), 'employees');
  }

  getEmployees() {
    return this.records$;
  }

  loadEmployees() {
    return this.load();
  }

  addEmployee(employee: EmployeeModels) {
    return this.create(employee);
  }

  updateEmployee(id: string, changes: Partial<EmployeeModels>) {
    return this.update(id, changes);
  }

  deleteEmployee(id: string) {
    return this.delete(id);
  }
}
