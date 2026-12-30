import { AfterViewInit, Component, computed, ElementRef, inject, OnDestroy, OnInit, signal, ViewChild } from '@angular/core';
import { FormBuilder, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { AttendanceRecord } from '../../models/attendance';
import { Department } from '../../models/department';
import { EmployeeModels } from '../../models/employee';
import { Project } from '../../models/project';
import { Tasks } from '../../models/tasks';
import { AttendanceService } from '../../services/attendance';
import { DepartmentService } from '../../services/department';
import { Employee } from '../../services/employee';
import { ProjectService } from '../../services/project';
import { Taskservice } from '../../services/taskservice';
import { WorkspacePreferencesService } from '../../services/workspace-preferences';
import { ConfirmClick } from './confirm-click.directive';

@Component({
  selector: 'app-management',
  imports: [ConfirmClick, FormsModule, ReactiveFormsModule],
  templateUrl: './management.html',
  styleUrl: './management.css',
})
export class Management implements OnInit, AfterViewInit, OnDestroy {
  private readonly fb = inject(FormBuilder);
  private readonly route = inject(ActivatedRoute);
  private readonly employeeService = inject(Employee);
  private readonly projectService = inject(ProjectService);
  private readonly taskService = inject(Taskservice);
  private readonly attendanceService = inject(AttendanceService);
  private readonly departmentService = inject(DepartmentService);
  private readonly preferencesService = inject(WorkspacePreferencesService);
  @ViewChild('employeeSearch') private employeeSearch?: ElementRef<HTMLInputElement>;
  private scrollTimer?: number;
  private preferencesTimer?: number;

  readonly employees = toSignal(this.employeeService.getEmployees(), { initialValue: [] as EmployeeModels[] });
  readonly projects = toSignal(this.projectService.getProjects(), { initialValue: [] as Project[] });
  readonly tasks = toSignal(this.taskService.getTasks(), { initialValue: [] as Tasks[] });
  readonly attendance = toSignal(this.attendanceService.getAttendance(), { initialValue: [] as AttendanceRecord[] });
  readonly departments = toSignal(this.departmentService.records$, { initialValue: [] as Department[] });
  employeeQuery = '';
  readonly departmentFilter = signal('all');
  readonly attendanceMonth = signal(this.currentMonth());
  readonly reportMonth = signal(this.currentMonth());
  readonly errorMessage = signal('');
  readonly preferencesSaved = signal(false);
  readonly preferences = this.preferencesService.preferences;

  get filteredEmployees(): EmployeeModels[] {
    const query = this.employeeQuery.trim().toLowerCase();
    const department = this.departmentFilter();
    return this.employees().filter((employee) => {
      const matchesQuery = !query || [employee.fullName, employee.email, employee.employeeCode, employee.designation]
        .some((value) => value.toLowerCase().includes(query));
      return matchesQuery && (department === 'all' || employee.departmentId === department);
    });
  }

  readonly monthlyAttendance = computed(() => this.attendance().filter((record) => record.date.startsWith(this.attendanceMonth())));
  readonly reportRecords = computed(() => this.attendance().filter((record) => record.date.startsWith(this.reportMonth())));
  readonly attendanceSummary = computed(() => this.countAttendance(this.monthlyAttendance()));
  readonly reportSummary = computed(() => {
    const attendance = this.countAttendance(this.reportRecords());
    const completeTasks = this.tasks().filter((task) => task.completed || task.status === 'Completed').length;
    return { ...attendance, employees: this.employees().length, projects: this.projects().length, tasks: this.tasks().length, completeTasks };
  });

  readonly departmentForm = this.fb.group({
    name: ['', Validators.required],
    code: ['', Validators.required],
    location: ['', Validators.required],
  });

  ngOnInit(): void {
    this.employeeService.loadEmployees().subscribe({
      error: (error: unknown) => {
        console.error('Could not load management data:', error);
        this.errorMessage.set('Could not load workspace data. Run npm start to start JSON Server.');
      },
    });
    this.projectService.loadProjects().subscribe();
    this.taskService.loadTasks().subscribe();
    this.attendanceService.loadAttendance().subscribe();
    this.departmentService.loadDepartments().subscribe();
  }

  ngAfterViewInit(): void {
    const section = this.route.snapshot.data['section'] as string | undefined;
    if (!section) return;
    this.scrollTimer = window.setTimeout(() => {
      document.getElementById(section)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      if (section === 'employees') this.employeeSearch?.nativeElement.focus();
    });
  }

  ngOnDestroy(): void {
    if (this.scrollTimer !== undefined) window.clearTimeout(this.scrollTimer);
    if (this.preferencesTimer !== undefined) window.clearTimeout(this.preferencesTimer);
  }

  updateEmployeeDepartment(employee: EmployeeModels, event: Event): void {
    const departmentId = (event.target as HTMLSelectElement).value;
    this.perform(this.employeeService.updateEmployee(employee.id, { departmentId }));
  }

  updateEmployeeDesignation(employee: EmployeeModels, event: Event): void {
    const designation = (event.target as HTMLInputElement).value.trim();
    if (designation) this.perform(this.employeeService.updateEmployee(employee.id, { designation }));
  }

  deleteEmployee(employee: EmployeeModels): void {
    this.perform(this.employeeService.deleteEmployee(employee.id));
  }

  addDepartment(): void {
    if (this.departmentForm.invalid) return this.departmentForm.markAllAsTouched();
    const value = this.departmentForm.getRawValue();
    const id = `D${String(this.nextNumber(this.departments(), 'D')).padStart(3, '0')}`;
    this.perform(this.departmentService.addDepartment({
      id,
      name: value.name ?? '',
      code: (value.code ?? '').toUpperCase(),
      managerId: null,
      location: value.location ?? '',
    }), () => this.departmentForm.reset());
  }

  updateDepartment(department: Department, field: 'managerId' | 'location', event: Event): void {
    const value = (event.target as HTMLSelectElement | HTMLInputElement).value;
    const changes: Partial<Department> = field === 'managerId'
      ? { managerId: value || null }
      : { location: value };
    this.perform(this.departmentService.updateDepartment(department.id, changes));
  }

  deleteDepartment(department: Department): void {
    if (this.employees().some((employee) => employee.departmentId === department.id)) {
      this.errorMessage.set('Move this department’s employees before deleting it.');
      return;
    }
    if (window.confirm(`Delete ${department.name}?`)) {
      this.perform(this.departmentService.deleteDepartment(department.id));
    }
  }

  updateProject(project: Project, field: 'status' | 'progress', event: Event): void {
    const element = event.target as HTMLSelectElement | HTMLInputElement;
    const changes = field === 'progress' ? { progress: Number(element.value) } : { status: element.value };
    this.perform(this.projectService.updateProject(project.id, changes));
  }

  updateProjectMembers(project: Project, event: Event): void {
    const select = event.target as HTMLSelectElement;
    const employeeIds = Array.from(select.selectedOptions, (option) => option.value);
    this.perform(this.projectService.updateProject(project.id, { employeeIds }));
  }

  deleteProject(project: Project): void {
    this.perform(this.projectService.deleteProject(project.id));
  }

  updateTask(task: Tasks, field: 'status' | 'assignedTo', event: Event): void {
    const value = (event.target as HTMLSelectElement).value;
    const changes = field === 'status' ? { status: value, completed: value === 'Completed' } : { assignedTo: value };
    this.perform(this.taskService.updateTask(task.id, changes));
  }

  deleteTask(task: Tasks): void {
    this.perform(this.taskService.deleteTask(task.id));
  }

  updateAttendance(record: AttendanceRecord, event: Event): void {
    const status = (event.target as HTMLSelectElement).value;
    this.perform(this.attendanceService.updateAttendance(record.id, {
      status,
      checkIn: status === 'Present' ? (record.checkIn ?? '09:00') : null,
      checkOut: status === 'Present' ? (record.checkOut ?? '18:00') : null,
      workHours: status === 'Present' ? (record.workHours || 8) : 0,
    }));
  }

  deleteAttendance(record: AttendanceRecord): void {
    this.perform(this.attendanceService.deleteAttendance(record.id));
  }

  savePreferences(): void {
    this.preferencesService.save(this.preferences());
    this.preferencesSaved.set(true);
    if (this.preferencesTimer !== undefined) window.clearTimeout(this.preferencesTimer);
    this.preferencesTimer = window.setTimeout(() => this.preferencesSaved.set(false), 2200);
  }

  setPreference(key: 'compact' | 'notifications', event: Event): void {
    const checked = (event.target as HTMLInputElement).checked;
    this.preferences.update((current) => ({ ...current, [key]: checked }));
    this.preferencesSaved.set(false);
  }

  employeeName(id: string): string {
    return this.employees().find((employee) => employee.id === id)?.fullName ?? 'Unknown employee';
  }

  employeeCountForDepartment(id: string): number {
    return this.employees().filter((employee) => employee.departmentId === id).length;
  }

  projectName(id: string): string {
    return this.projects().find((project) => project.id === id)?.name ?? id;
  }

  private perform<T>(request: import('rxjs').Observable<T>, success?: () => void): void {
    this.errorMessage.set('');
    request.subscribe({
      next: () => success?.(),
      error: (error: unknown) => {
        console.error('Management update failed:', error);
        this.errorMessage.set('Could not save this change. Check that JSON Server is running.');
      },
    });
  }

  private countAttendance(records: AttendanceRecord[]) {
    const present = records.filter((record) => ['Present', 'Late', 'Work From Home'].includes(record.status)).length;
    const absent = records.filter((record) => record.status === 'Absent').length;
    const leave = records.filter((record) => ['Leave', 'On Leave'].includes(record.status)).length;
    const total = present + absent;
    return { present, absent, leave, total, rate: total ? Math.round((present / total) * 100) : 0 };
  }

  private nextNumber(records: { id: string }[], prefix: string): number {
    return records.reduce((max, record) => Math.max(max, Number(record.id.replace(prefix, '')) || 0), 0) + 1;
  }

  private currentMonth(): string {
    const date = new Date();
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
  }

}
