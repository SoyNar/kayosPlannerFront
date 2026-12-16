import { computed, inject, Injectable, signal } from "@angular/core";
import { TaskService } from "../../../app/services/task.service";
import { Task, TaskStatus } from "../../../app/models/task-models";
import { signalSetFn } from "@angular/core/primitives/signals";

@Injectable({providedIn:'root'})


export class TaskStateService{
    private api = inject(TaskService);

    //estado principal

     readonly _tasks = signal<Task[]>([]);
     readonly tasks = this._tasks.asReadonly()
    view = signal<'board'|'list'>('board');
    search = signal('');

    sort = signal<'dueDate'|'name'|'status'|'priority'>('dueDate');
    activateFilter = signal<'all'| TaskStatus>('all');

    private statusOrder: Record<TaskStatus,number> = {
        'pending': 0,
    'in-progress': 1,
    'completed': 2
    }

    //calculo reactivo de tareas

    visibleTask = computed(() => {
        const q = this.search().toLowerCase().trim();
        const filter = this.activateFilter();
        const sortBy = this.sort()

   return this._tasks()
      .filter(t => filter === 'all' || t.status === filter)
      .filter(t => !q || t.name.toLowerCase().includes(q))
      .sort((a, b) => {
        if (sortBy === 'name') return a.name.localeCompare(b.name);
        if (sortBy === 'status') return this.statusOrder[a.status] - this.statusOrder[b.status];
        return (a.dueDate ?? '').localeCompare(b.dueDate ?? '');
      });
  });

   count = computed(() => this.visibleTask().length)
   loadTasks(spaceId: number) {
    this._tasks.set([]);
  this.api.getAll(spaceId).subscribe({
    next: list => {
      console.log('llegaron:', list);
      this._tasks.set(list);
    },
    error: err => console.error('falló getAll:', err)
  });
}
add(task:Task):void{
        this._tasks.update(list => [...list,task]);
    }

update(task: Task): void {
  this._tasks.update(list => list.map(t => (t.id === task.id ? task : t)));
}

patch(id: Task['id'], changes: Partial<Task>): void {
  this._tasks.update(list => list.map(t => (t.id === id ? { ...t, ...changes } : t)));
}

setAll(list: Task[]): void {
  this._tasks.set(list);
}
}