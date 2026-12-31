import { Component, OnInit, inject, signal } from '@angular/core';
import { Employees } from '../../services/employees';
import { Projects } from '../../services/projects';
import { Tasks } from '../../services/tasks';
import { Attendance } from '../../services/attendance';
import { forkJoin } from 'rxjs';
import { Quickactions } from '../quickactions/quickactions';
import { Recentemployee } from '../recentemployee/recentemployee';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [Quickactions, Recentemployee],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})


export class Dashboard implements OnInit {

  private readonly employeeService = inject(Employees);
  private readonly projectService = inject(Projects);
  private readonly taskService = inject(Tasks);
  private readonly attendanceService = inject(Attendance);

  totalEmployees = signal(0);
  totalProjects = signal(0);
  totalTasks = signal(0);
  activeAttendance = signal(0);

  ngOnInit(): void {

    forkJoin({
      employees: this.employeeService.loadEmployees(),
      projects: this.projectService.loadProjects(),
      tasks: this.taskService.loadTasks(),
      attendance: this.attendanceService.loadAttendance()
    }).subscribe({

      next: (data) => {

        // Total employees
        this.totalEmployees.set(data.employees.length);

        // Total projects
        this.totalProjects.set(data.projects.length);

        // Total tasks
        this.totalTasks.set(data.tasks.length);

        // Today's active attendance
        const today = new Date().toLocaleDateString('en-CA');

        const presentCount = data.attendance.filter(
          attendance =>
            attendance.date === today &&
            attendance.status === 'Present'
        ).length;

        const totalEmployees = data.employees.length;

        this.activeAttendance.set(
          totalEmployees > 0
            ? Math.round((presentCount / totalEmployees) * 100)
            : 0
        );

      },
      error: (error) => {
        console.error('Dashboard loading failed:', error);
      }

    });

  }
}

