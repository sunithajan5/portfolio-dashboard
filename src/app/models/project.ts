export interface Project {
  id: number;
  title: string;
  description: string;
  techStack: string;
  repoUrl: string;
  liveUrl: string | null;
  createdAt: string;
}