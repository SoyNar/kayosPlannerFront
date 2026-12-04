export interface Task {
    id: number;
    name: string;
    description?: string;
    dueDate: string;
    status: TaskStatus;
    categoryId: number;
    priority?: TaskyosPriority
}

export type ApiTaskStatus = 'PENDING' | 'IN_PROGRESS' | 'DONE';
export type ApiTask = Omit<Task, 'status'> & { status: ApiTaskStatus };

export type TaskStatus = 'pending' | 'in-progress' | 'completed';

export type TaskyosPriority = 'NORMAL' | 'LOW' | 'HIGTH'


export const TO_API_STATUS: Record<TaskStatus, ApiTaskStatus    > = {
  'pending': 'PENDING',
  'in-progress': 'IN_PROGRESS',
  'completed': 'DONE'
};

export const FROM_API_STATUS: Record<ApiTaskStatus, TaskStatus> = {
  PENDING: 'pending',
  IN_PROGRESS: 'in-progress',
  DONE: 'completed'
};