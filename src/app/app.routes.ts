import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./studentdashboard/dashboard/dashboard').then((module) => module.Dashboard),
    pathMatch: 'full',
  },
  { path: 'dashboard', redirectTo: '', pathMatch: 'full' },
  {
    path: 'employees/new',
    loadComponent: () =>
      import('./studentdashboard/add-employee/add-employee').then((module) => module.AddEmployee),
  },
];
