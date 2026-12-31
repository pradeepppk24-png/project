export interface Projects {
    id: string,
    name: string,
    description: string,
    departmentId: string,
    managerId: string,
    employeeIds: [
      string,
      string,
      string
    ],
    startDate: string,
    endDate: string,
    status: string,
    priority: string,
    progress: number
  }

