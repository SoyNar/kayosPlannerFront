import { TaskStatus, TaskyosPriority } from "../../../app/models/task-models";

export interface TaskFormPayload {
    name:string,
    description:string;
    dueDate: string,
    status: TaskStatus
    priority: TaskyosPriority
    categoryId: number | null
}


export interface BoardColumn {
  key: TaskStatus;
  css: string;
  title: string;
}

export type TaskCreateRequest = TaskFormPayload & { spaceId: number };