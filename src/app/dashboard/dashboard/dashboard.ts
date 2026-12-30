import { AsyncPipe } from '@angular/common';
import { Component, inject, OnInit, signal } from '@angular/core';
import { combineLatest, forkJoin, map } from 'rxjs';
import { StatCard } from '../stat-card/stat-card';
import { RecentEmployees } from '../recent-employees/recent-employees';
import { OngoingProjects } from '../ongoing-projects/ongoing-projects';
import { Mytasks } from '../mytasks/mytasks';
import { Quickactions } from '../quickactions/quickactions';
import { Employee } from '../../services/employee';
import { ProjectService } from '../../services/project';
import { Taskservice } from '../../services/taskservice';
import { AttendanceService } from '../../services/attendance';
import { DepartmentService } from '../../services/department';
import { NotificationService } from '../../services/notification';
import { AttendanceRecord } from '../../models/attendance';
import { HttpStatusService } from '../../services/http-status';

@Component({
  selector: 'app-dashboard',
  imports: [AsyncPipe, StatCard, RecentEmployees, OngoingProjects, Mytasks, Quickactions],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard implements OnInit {
  private readonly employeeService = inject(Employee);
  private readonly projectService = inject(ProjectService);
  private readonly taskService = inject(Taskservice);
  private readonly attendanceService = inject(AttendanceService);
  private readonly departmentService = inject(DepartmentService);
  private readonly notificationService = inject(NotificationService);
  private readonly httpStatus = inject(HttpStatusService);

  readonly loading = this.httpStatus.loading;
  readonly loadError = signal('');

  readonly summary$ = combineLatest([
    this.employeeService.getEmployees(),
    this.projectService.getProjects(),
    this.taskService.getTasks(),
    this.attendanceService.getAttendance(),
  ]).pipe(
    map(([employees, projects, tasks, attendance]) => {
      const report = this.attendanceForReportDate(attendance);
      const leave = report.filter((record) => ['Leave', 'On Leave'].includes(record.status)).length;
      const absent = report.filter((record) => record.status === 'Absent').length;
      const present = report.filter((record) => ['Present', 'Late', 'Work From Home'].includes(record.status)).length;
      const attendanceBase = present + absent;
      return {
        employees: employees.length,
        activeEmployees: employees.filter((employee) => employee.status === 'Active').length,
        projects: projects.length,
        tasks: tasks.length,
        completedTasks: tasks.filter((task) => task.completed || task.status === 'Completed').length,
        projectStatuses: ['In Progress', 'Planning', 'On Hold', 'Completed'].map((status) => ({
          name: status,
          count: projects.filter((project) => project.status === status).length,
          percent: projects.length ? Math.round((projects.filter((project) => project.status === status).length / projects.length) * 100) : 0,
        })),
        attendancePercent: attendanceBase ? Math.round((present / attendanceBase) * 100) : 0,
        attendancePresent: present,
        attendanceAbsent: absent,
        attendanceLeave: leave,
        attendanceDate: report[0]?.date ?? 'No records',
      };
    }),
  );

  ngOnInit(): void {
    forkJoin({
      employees: this.employeeService.loadEmployees(),
      projects: this.projectService.loadProjects(),
      tasks: this.taskService.loadTasks(),
      attendance: this.attendanceService.loadAttendance(),
      departments: this.departmentService.loadDepartments(),
      notifications: this.notificationService.loadNotifications(),
    }).subscribe({
      error: (error: unknown) => {
        console.error('Could not load dashboard data from JSON Server:', error);
        this.loadError.set('Dashboard data could not be loaded. Run npm start to start the app and JSON Server.');
      },
    });
  }

  private attendanceForReportDate(records: AttendanceRecord[]): AttendanceRecord[] {
    if (!records.length) return [];
    const today = new Date();
    const todayString = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
    const reportDate = records.some((record) => record.date === todayString)
      ? todayString
      : records.reduce((latest, record) => record.date > latest ? record.date : latest, records[0].date);
    return records.filter((record) => record.date === reportDate);
  }
}
