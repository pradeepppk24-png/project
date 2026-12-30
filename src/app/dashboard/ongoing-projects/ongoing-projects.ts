import { AsyncPipe, DatePipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { Project } from '../../models/project';
import { ProjectService } from '../../services/project';
import { catchError, map, of } from 'rxjs';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-ongoing-projects',
  imports: [AsyncPipe, DatePipe, RouterLink],
  templateUrl: './ongoing-projects.html',
  styleUrl: './ongoing-projects.css',
})
export class OngoingProjects {
  private readonly projectService = inject(ProjectService);
  loadError = '';

  projects$ = this.projectService.getProjects().pipe(
    map((projects: Project[]) =>
      projects.filter((project) => ['In Progress', 'On Hold'].includes(project.status)).slice(0, 3),
    ),
    catchError((error: unknown) => {
      console.error('Failed to load projects from /data/projects.json:', error);
      this.loadError = 'Could not load projects. Check that /data/projects.json is available.';
      return of([]);
    }),
  );
}
