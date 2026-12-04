import { Component, input, output } from '@angular/core';
import { Task, TaskStatus } from '../../../../app/models/task-models';
import { CdkDragDrop, DragDropModule } from '@angular/cdk/drag-drop';
import { BoardColumn } from '../../models/task-form.model';
import { TasksBoardColumnComponent } from '../tasks-board-column/tasks-board-column.component';

@Component({
  selector: 'app-tasks-board',
  standalone: true,
  imports: [TasksBoardColumnComponent,DragDropModule],
  templateUrl: './tasks-board.component.html',
  styleUrl: './tasks-board.component.scss'
})
export class TasksBoardComponent {


  tasks = input.required<Task[]>();

  dropped = output<CdkDragDrop<TaskStatus, TaskStatus, Task>>();
  edit = output<Task>();
  delete = output<Task>();
  add = output<void>();

  columns: BoardColumn[] = [
    { key: 'pending', css: 'pending', title: 'Pendiente' },
    { key: 'in-progress', css: 'progress', title: 'En progreso' },
    { key: 'completed', css: 'done', title: 'Completada' },
  ];
}
