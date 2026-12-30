import { Component } from '@angular/core';
import { map } from 'rxjs';
import { Tasks } from '../../models/tasks';
import { AsyncPipe, DatePipe } from '@angular/common';
import { inject } from '@angular/core';
import { Taskservice } from '../../services/taskservice';
import { ProjectService } from '../../services/project';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-mytasks',
  imports: [DatePipe, AsyncPipe, RouterLink],
  templateUrl: './mytasks.html',
  styleUrl: './mytasks.css',
})
export class Mytasks {
  
  private readonly taskService = inject(Taskservice);
  private readonly projectService = inject(ProjectService);

  tasks$ = this.taskService.getTasks().pipe(
    map((tasks: Tasks[]) => tasks.slice(0, 3))
  );

  projectName(projectId: string): string {
    return this.projectService.snapshot.find((project) => project.id === projectId)?.name ?? projectId;
  }

  toggleComplete(task: Tasks, event: Event): void {
    const completed = (event.target as HTMLInputElement).checked;
    this.taskService.updateTask(task.id, { completed, status: completed ? 'Completed' : 'To Do' }).subscribe();
  }

}

