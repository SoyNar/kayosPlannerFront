  import { Component, computed, DestroyRef, effect, inject, OnDestroy, OnInit, signal, untracked } from '@angular/core';
  import { CdkDragDrop, DragDropModule } from '@angular/cdk/drag-drop';
  import { filter, Subscription } from 'rxjs';
  import { TaskService } from '../../../app/services/task.service';
  import { Task, TaskStatus } from '../../../app/models/task-models';
  import { PageHeaderService } from '../../../app/services/page-header.service';
  import { TaskCardComponent } from '../components/task-card/task-card.component';
  import { TaskStateService } from '../services/task-state.service';
  import { TaskFiltersComponent } from '../components/task-filters/task-filters.component';
  import { TaskFormComponent } from '../components/task-form/task-form.component';
import { SpaceStateService } from '../services/space-state.service';
import { ProgressCardComponent } from '../../../app/shared/progress-card/progress-card.component';
import { PageHeaderComponent } from '../../../app/shared/page-header/page-header.component';
import { TasksBoardColumnComponent } from '../components/tasks-board-column/tasks-board-column.component';
import { PAGE_HEADER } from '../const/task-page';
import { TasksListComponent } from '../components/tasks-list/tasks-list.component';
import { TasksBoardComponent } from '../components/tasks-board/tasks-board.component';
import { CategoryState } from '../../categories/state/category-state.service';
import { TaskFormPayload } from '../models/task-form.model';

  @Component({
    selector: 'app-tasks',
    standalone: true,
    imports: [DragDropModule,TaskCardComponent,TaskFiltersComponent,TaskFormComponent,
      ProgressCardComponent,PageHeaderComponent, TasksBoardColumnComponent,TasksListComponent,TasksBoardComponent
    ],
    templateUrl: './tasks.component.html',
    styleUrl: './tasks.component.scss'
  })
  export class TasksComponent  implements OnInit, OnDestroy {



      private api = inject(TaskService);
      private destroyRef = inject(DestroyRef);
      private pageHeader = inject(PageHeaderService);

       stateSpace = inject(SpaceStateService);
       categorieState = inject(CategoryState);
      state = inject(TaskStateService)

      totalCount = computed(() => this.state.tasks().length);
      completedCount = computed(() => this.state.tasks().filter(t => t.status === 'completed').length);
      categories = this.categorieState.categories;

    constructor() {
      this.destroyRef.onDestroy(() => this.moves.forEach(s => s.unsubscribe()));

      effect(() => {
        const id = this.stateSpace.activeSpaceId();
        if(id === null) return;
        untracked(() => this.state.loadTasks(id))
      })
    }
    

    //form

    formOpen = signal(false);
    editing = signal<Task | null>(null);

    //columns

  columns: { key: TaskStatus; css: string; title: string }[] = [
    { key: 'pending', css: 'pending', title: 'Pendiente' },
    { key: 'in-progress', css: 'progress', title: 'En progreso' },
    { key: 'completed', css: 'done', title: 'Completada' }
  ];

  cssFor(status: TaskStatus): string {
    return this.columns.find(c => c.key === status)?.css ?? 'pending';
  }

  
    private moves = new Map<Task['id'], Subscription>();

    //on init -- on destroy
    ngOnInit() {
      this.pageHeader.set(PAGE_HEADER(() => this.openNew()));
      this.stateSpace.init();
    }

    ngOnDestroy() {
      this.pageHeader.reset();
    }

    refresh() {
      const id = this.stateSpace.activeSpaceId();
      if(id !== null) this.state.loadTasks(id)
    }

    countFor(status: TaskStatus) {
      return this.tasksFor(status).length;
    }

    tasksFor(status: TaskStatus) {
      return  this.state.visibleTask().filter(t => t.status === status);
    }

    openNew() {
      this.editing.set(null);
      this.formOpen.set(true);
    }

    openEdit(task: Task) {
      this.editing.set(task);
      this.formOpen.set(true);
    }

onSaved(payload: TaskFormPayload) {
  const spaceId = this.stateSpace.activeSpaceId();
  if (spaceId === null) {
    console.error('No hay espacio activo');
    return;
  }

  this.api.create({ ...payload, spaceId }).subscribe({
    next: (task: Task) => {
      this.state.add(task);
      this.formOpen.set(false);
    },
    error: err => console.error('Error al crear la tarea:', err)
  });
}

    onDrop(event: CdkDragDrop<TaskStatus, TaskStatus, Task>) {
      if (event.previousContainer === event.container) return;
      this.move(event.item.data.id, event.container.data);
    }

    move(id: Task['id'], newStatus: TaskStatus) {
      const original = this.state.tasks().find(t => t.id === id);
      if (!original || original.status === newStatus) return;

      this.moves.get(id)?.unsubscribe();

      // 1. Mueve la tarjeta al instante
        this.state.patch(id, { status: newStatus });

      // 2. Guarda en segundo plano
   const sub = this.api.move(original, newStatus).subscribe({
      next: updated => this.state.update(updated),
      error: err => {
        console.error('Error al mover la tarea:', err);
        this.state.update(original);
      }
    });

      this.moves.set(id, sub);
    }

    remove(task: Task) {
      /* pendiente: api.remove(task.id) y refrescar */
    }
  }