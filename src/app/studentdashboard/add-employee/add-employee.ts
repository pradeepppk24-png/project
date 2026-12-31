import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Employees as EmployeesService } from '../../services/employees';
import { Employees as EmployeeRecord } from '../../models/employees';

@Component({
  selector: 'app-add-employee',
  imports: [ReactiveFormsModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './add-employee.html',
  styleUrl: './add-employee.css',
})
export class AddEmployee {
  private readonly fb = inject(FormBuilder);
  private readonly employeeService = inject(EmployeesService);
  readonly router = inject(Router);

  employeeForm = this.fb.nonNullable.group({
    firstName: ['', Validators.required],
    lastName: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    phone: ['', Validators.required],
    departmentId: ['', Validators.required],
    designation: ['', Validators.required],
    joiningDate: ['', Validators.required],
    location: ['', Validators.required],
    employmentType: ['', Validators.required],
    status: ['Active']
  });

  onSubmit(): void {
    if (this.employeeForm.invalid) {
      this.employeeForm.markAllAsTouched();
      return;
    }

    const formValue = this.employeeForm.getRawValue();
    const id = Date.now();
    const employee: EmployeeRecord = {
      ...formValue,
      id: `E${id}`,
      employeeCode: `EMP${id}`,
      fullName: `${formValue.firstName} ${formValue.lastName}`,
      managerId: null,
    };

    this.employeeService.addEmployee(employee).subscribe({
      next: () => {
        alert('Employee added successfully!');
        this.router.navigate(['/']);
      },
      error: (error) => {
        console.error('Error adding employee:', error);
      }
    });
  }
}