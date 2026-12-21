import { Component, input } from '@angular/core';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class DashboardCardsComponent {

  totalStudents = input<number>(0);

  activeStudents = input<number>(0);

  inactiveStudents = input<number>(0);

}
