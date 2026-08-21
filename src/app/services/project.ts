import { Injectable, signal } from '@angular/core';
import { Project } from '../models/project';

// TODO: once the .NET API is reachable, replace this static signal
// with one populated from an HttpClient call.

const MOCK_PROJECTS: Project[] = [
  {
    id: 1,
    title: 'Portfolio Dashboard',
    description: 'This site — an Angular + .NET + PostgreSQL dashboard showcasing my projects.',
    techStack: 'Angular, .NET 8, PostgreSQL',
    repoUrl: 'https://github.com/YOUR-USERNAME/portfolio-dashboard',
    liveUrl: null,
    createdAt: new Date().toISOString()
  }
];

@Injectable({
  providedIn: 'root'
})
export class ProjectService {
  projects = signal<Project[]>(MOCK_PROJECTS);
}