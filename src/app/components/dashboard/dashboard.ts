import { Component, inject } from '@angular/core';
import { ProjectService } from '../../services/project';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss'
})
export class Dashboard {
  private projectService = inject(ProjectService);
  projects = this.projectService.projects;
}