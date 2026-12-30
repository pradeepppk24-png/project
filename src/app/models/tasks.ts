export interface Tasks {
  id: string;
  title: string;
  description: string;
  projectId: string;
  assignedTo: string;
  assignedBy: string;
  priority: 'High' | 'Medium' | 'Low';
  status: string;
  startDate: string;
  dueDate: string;
  completed: boolean;
  progress?: number;
}

