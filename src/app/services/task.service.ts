import { inject, Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { ApiTask, FROM_API_STATUS, Task, TaskStatus, TO_API_STATUS } from '../models/task-models';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class TaskService {

private base = '/api/planner/task';
  private http = inject(HttpClient);

  constructor() { }

   getAll(spaceId: number): Observable<Task[]> {
    return this.http.get<ApiTask[]>(this.base,{params:{spaceId}}).pipe(
      map(list => list.map(t => ({...t,status:FROM_API_STATUS[t.status]})))
    );
  }

  move(task: Task, status: TaskStatus): Observable<Task> {
  return this.http
    .put<ApiTask>(`${this.base}/status/${task.id}`, { status: TO_API_STATUS[status] })
    .pipe(map(t => ({ ...t, status: FROM_API_STATUS[t.status] })));
}

 create(task: Task):Observable<Task>{
  return this.http.post<Task>(this.base,task);
 }

}
