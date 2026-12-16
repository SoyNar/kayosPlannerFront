import { inject, Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { ApiTask, FROM_API_STATUS, Task, TaskStatus, TO_API_STATUS } from '../models/task-models';
import { HttpClient } from '@angular/common/http';
import { TaskCreateRequest, TaskFormPayload } from '../../features/tasks/models/task-form.model';

@Injectable({
  providedIn: 'root'
})
export class TaskService {

private base = '/api/planner/task';
  private http = inject(HttpClient);

  constructor() { }

  getAll(spaceId: number): Observable<Task[]> {
  return this.http
    .get<ApiTask[]>(`${this.base}?spaceId=${spaceId}`)
    .pipe(map(list => list.map(api => this.fromApi(api))));
}

  move(task: Task, status: TaskStatus): Observable<Task> {
  return this.http
    .put<ApiTask>(`${this.base}/status/${task.id}`, { status: TO_API_STATUS[status] })
    .pipe(map(t => ({ ...t, status: FROM_API_STATUS[t.status] })));
}

 create(task: TaskCreateRequest):Observable<Task>{
  return this.http.post<ApiTask>(this.base,this.toApi(task))
  .pipe(map(api => this.fromApi(api)));
 }

 private toApi(payload: TaskCreateRequest) {
  return {
    ...payload,
    status: TO_API_STATUS[payload.status]
  };
}

private fromApi(api: ApiTask): Task {
  return {
    ...api,
    status: FROM_API_STATUS[api.status]
  };


}

}
