import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'dashboard' },
  {
    path: 'dashboard',
    loadComponent: () =>
      import('./dashboard/dashboard/dashboard').then((module) => module.Dashboard),
  },
  {
    path: 'employees',
    loadComponent: () =>
      import('./dashboard/management/management').then((module) => module.Management),
    data: { section: 'employees', title: 'Employee Management' },
  },
  {
    path: 'departments',
    loadComponent: () =>
      import('./dashboard/management/management').then((module) => module.Management),
    data: { section: 'departments', title: 'Department Management' },
  },
  {
    path: 'projects',
    loadComponent: () =>
      import('./dashboard/management/management').then((module) => module.Management),
    data: { section: 'projects', title: 'Project Management' },
  },
  {
    path: 'tasks',
    loadComponent: () =>
      import('./dashboard/management/management').then((module) => module.Management),
    data: { section: 'tasks', title: 'Task Management' },
  },
  {
    path: 'attendance',
    loadComponent: () =>
      import('./dashboard/management/management').then((module) => module.Management),
    data: { section: 'attendance', title: 'Attendance Management' },
  },
  {
    path: 'reports',
    loadComponent: () =>
      import('./dashboard/management/management').then((module) => module.Management),
    data: { section: 'reports', title: 'Reports' },
  },
  {
    path: 'settings',
    loadComponent: () =>
      import('./dashboard/management/management').then((module) => module.Management),
    data: { section: 'settings', title: 'Settings' },
  },
  { path: '**', redirectTo: 'dashboard' },
];
