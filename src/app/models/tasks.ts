export interface Tasks {
    id: string,
    title: string,
    description: string,
    projectId: string,
    assignedTo: string,
    assignedBy: string,
    priority: string,
    status: string,
    startDate: string,
    dueDate: string,
    completed: boolean
}
