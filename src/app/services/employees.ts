import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { inject } from '@angular/core';
import { Employees as EmployeeRecord } from '../models/employees';

@Injectable({
  providedIn: 'root',
})
export class Employees {

  private http = inject(HttpClient);
  private readonly apiUrl = 'http://localhost:3000/employees';

  loadEmployees(): Observable<EmployeeRecord[]> {
    return this.http.get<EmployeeRecord[]>(this.apiUrl);
  }

  addEmployee(employee: EmployeeRecord): Observable<EmployeeRecord> {
    return this.http.post<EmployeeRecord>(this.apiUrl, employee);
  }
}
