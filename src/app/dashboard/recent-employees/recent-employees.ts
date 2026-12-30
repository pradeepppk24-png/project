import { AsyncPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { Employee } from '../../services/employee';
import { EmployeeModels } from '../../models/employee';
import { catchError, map, of } from 'rxjs';
import { DepartmentService } from '../../services/department';
import { InitialsPipe } from './initials.pipe';
import { RouterLink } from '@angular/router';
@Component({
  selector: 'app-recent-employees',
  imports: [AsyncPipe, InitialsPipe, RouterLink],
  templateUrl: './recent-employees.html',
  styleUrl: './recent-employees.css',
})
export class RecentEmployees {
  private readonly employeeService = inject(Employee);
  private readonly departmentService = inject(DepartmentService);
  loadError = '';

  employees$ = this.employeeService.getEmployees().pipe(
    map((employees: EmployeeModels[]) =>
      [...employees]
        .sort(
          (a, b) =>
            new Date(b.joiningDate).getTime() -
            new Date(a.joiningDate).getTime(),
        )
        .slice(0, 4),
    ),
    catchError((error: unknown) => {
      console.error('Failed to load employees from /data/employees.json:', error);
      this.loadError = 'Could not load employees. Check that /data/employees.json is available.';
      return of([]);
    }),
  );

  departmentName(departmentId: string): string {
    return this.departmentService.snapshot.find((department) => department.id === departmentId)?.name ?? departmentId;
  }
}
