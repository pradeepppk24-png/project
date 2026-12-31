import { Component } from '@angular/core';
import { inject } from '@angular/core';
import { Employees } from '../../services/employees';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-recentemployee',
  imports: [AsyncPipe],
  templateUrl: './recentemployee.html',
  styleUrl: './recentemployee.css',
})
export class Recentemployee {

  private readonly employeeService = inject(Employees);

  employees$ = this.employeeService.loadEmployees();

}
