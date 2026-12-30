import { Component, HostListener, inject, signal } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { AbstractControl, FormBuilder, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms';
import { Observable } from 'rxjs';
import { AttendanceRecord } from '../../models/attendance';
import { EmployeeModels } from '../../models/employee';
import { Project } from '../../models/project';
import { Tasks } from '../../models/tasks';
import { AttendanceService } from '../../services/attendance';
import { DepartmentService } from '../../services/department';
import { Employee } from '../../services/employee';
import { ProjectService } from '../../services/project';
import { Taskservice } from '../../services/taskservice';

type ActionKind = 'employee' | 'project' | 'task' | 'attendance';

function validateProjectDates(form: AbstractControl): ValidationErrors | null {
  const startDate = form.get('startDate')?.value;
  const endDate = form.get('endDate')?.value;

  if (startDate && endDate && endDate < startDate) {
    return { endDateBeforeStart: true };
  }

  return null;
}

@Component({
  selector: 'app-quickactions',
  imports: [AsyncPipe, ReactiveFormsModule],
  templateUrl: './quickactions.html',
  styleUrl: './quickactions.css',
})
export class Quickactions {
  private readonly fb = inject(FormBuilder);
  private readonly employeeService = inject(Employee);
  private readonly projectService = inject(ProjectService);
  private readonly taskService = inject(Taskservice);
  private readonly attendanceService = inject(AttendanceService);
  private readonly departmentService = inject(DepartmentService);

  readonly activeAction = signal<ActionKind | null>(null);
  readonly saving = signal(false);
  readonly errorMessage = signal('');
  readonly employees = this.employeeService.getEmployees();
  readonly projects = this.projectService.getProjects();
  readonly departments = this.departmentService.records$;

  readonly employeeForm = this.fb.group({
    firstName: ['', Validators.required],
    lastName: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    phone: [''],
    departmentId: ['', Validators.required],
    designation: ['', Validators.required],
    location: ['', Validators.required],
  });

  readonly projectForm = this.fb.group({
    name: ['', Validators.required],
    description: ['', Validators.required],
    departmentId: ['', Validators.required],
    managerId: ['', Validators.required],
    priority: ['Medium', Validators.required],
    startDate: [this.today(), Validators.required],
    endDate: ['', Validators.required],
  }, { validators: validateProjectDates });

  readonly taskForm = this.fb.group({
    title: ['', Validators.required],
    description: ['', Validators.required],
    projectId: ['', Validators.required],
    assignedTo: ['', Validators.required],
    priority: ['Medium', Validators.required],
    dueDate: ['', Validators.required],
  });

  readonly attendanceForm = this.fb.group({
    employeeId: ['', Validators.required],
    date: [this.today(), Validators.required],
    status: ['Present', Validators.required],
  });

  open(action: ActionKind): void {
    this.errorMessage.set('');
    this.activeAction.set(action);
  }

  close(): void {
    this.activeAction.set(null);
    this.errorMessage.set('');
  }

  @HostListener('document:keydown.escape')
  closeOnEscape(): void {
    if (this.activeAction()) this.close();
  }

  saveEmployee(): void {
    if (this.employeeForm.invalid) return this.employeeForm.markAllAsTouched();
    const value = this.employ+eeForm.getRawValue();
    const next = this.nextNumber(this.employeeService.snapshot, 'E');
    const nextEmployeeCode = Math.max(1000, ...this.employeeService.snapshot.map((record) => Number(record.employeeCode.replace('EMP', '')) || 0)) + 1;
    const fullName = `${value.firstName} ${value.lastName}`.trim();
    const employee: EmployeeModels = {
      id: `E${String(next).padStart(3, '0')}`,
      employeeCode: `EMP${nextEmployeeCode}`,
      firstName: value.firstName ?? '',
      lastName: value.lastName ?? '',
      fullName,
      email: value.email ?? '',
      phone: value.phone ?? '',
      departmentId: value.departmentId ?? '',
      designation: value.designation ?? '',
      joiningDate: this.today(),
      location: value.location ?? '',
      employmentType: 'Full-time',
      status: 'Active',
      managerId: null,
    };
    this.save(this.employeeService.addEmployee(employee));
  }

  saveProject(): void {
    if (this.projectForm.invalid) return this.projectForm.markAllAsTouched();
    const value = this.projectForm.getRawValue();
    const next = this.nextNumber(this.projectService.snapshot, 'P');
    const project: Project = {
      id: `P${String(next).padStart(3, '0')}`,
      name: value.name ?? '',
      description: value.description ?? '',
      departmentId: value.departmentId ?? '',
      managerId: value.managerId ?? '',
      employeeIds: [],
      startDate: value.startDate ?? this.today(),
      endDate: value.endDate ?? this.today(),
      status: 'In Progress',
      priority: value.priority ?? 'Medium',
      progress: 0,
    };
    this.save(this.projectService.addProject(project));
  }

  saveTask(): void {
    if (this.taskForm.invalid) return this.taskForm.markAllAsTouched();
    const value = this.taskForm.getRawValue();
    const next = this.nextNumber(this.taskService.snapshot, 'T');
    const task: Tasks = {
      id: `T${String(next).padStart(3, '0')}`,
      title: value.title ?? '',
      description: value.description ?? '',
      projectId: value.projectId ?? '',
      assignedTo: value.assignedTo ?? '',
      assignedBy: 'E001',
      priority: (value.priority as Tasks['priority']) ?? 'Medium',
      status: 'To Do',
      startDate: this.today(),
      dueDate: value.dueDate ?? this.today(),
      completed: false,
      progress: 0,
    };
    this.save(this.taskService.addTask(task));
  }

  saveAttendance(): void {
    if (this.attendanceForm.invalid) return this.attendanceForm.markAllAsTouched();
    const value = this.attendanceForm.getRawValue();
    const existing = this.attendanceService.snapshot.find(
      (record) => record.employeeId === value.employeeId && record.date === value.date,
    );
    const status = (value.status as AttendanceRecord['status']) ?? 'Present';
    const changes: Partial<AttendanceRecord> = {
      status,
      checkIn: status === 'Present' ? '09:00' : null,
      checkOut: status === 'Present' ? '18:00' : null,
      workHours: status === 'Present' ? 8 : 0,
    };
    if (existing) {
      this.save(this.attendanceService.updateAttendance(existing.id, changes));
      return;
    }
    const next = this.nextNumber(this.attendanceService.snapshot, 'A');
    this.save(this.attendanceService.addAttendance({
      id: `A${String(next).padStart(3, '0')}`,
      employeeId: value.employeeId ?? '',
      date: value.date ?? this.today(),
      ...changes,
    } as AttendanceRecord));
  }

  private save<T>(request: Observable<T>): void {
    this.saving.set(true);
    this.errorMessage.set('');
    request.subscribe({
      next: () => {
        this.saving.set(false);
        this.close();
        this.employeeForm.reset();
        this.projectForm.reset({ startDate: this.today(), priority: 'Medium' });
        this.taskForm.reset({ priority: 'Medium' });
        this.attendanceForm.reset({ date: this.today(), status: 'Present' });
      },
      error: (error: unknown) => {
        console.error('Could not save dashboard record:', error);
        this.saving.set(false);
        this.errorMessage.set('Could not save this record. Make sure the JSON Server is running.');
      },
    });
  }

  private nextNumber(records: { id: string }[], prefix: string): number {
    return records.reduce((max, record) => {
      const value = Number(record.id.replace(prefix, ''));
      return Number.isFinite(value) ? Math.max(max, value) : max;
    }, 0) + 1;
  }

  private today(): string {
    const date = new Date();
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
  }
}
