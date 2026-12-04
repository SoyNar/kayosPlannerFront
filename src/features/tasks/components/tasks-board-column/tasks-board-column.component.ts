import { Component, computed, input, output } from '@angular/core';
import { BoardColumn } from '../../models/task-form.model';
import { Task } from '../../../../app/models/task-models';
import { CdkDragDrop, DragDropModule } from '@angular/cdk/drag-drop';
import { TaskCardComponent } from '../task-card/task-card.component';

@Component({
  selector: 'app-tasks-board-column',
  standalone: true,
  imports: [TaskCardComponent,DragDropModule],
  templateUrl: './tasks-board-column.component.html',
  styleUrl: './tasks-board-column.component.scss'
})
export class TasksBoardColumnComponent {

  col = input.required<BoardColumn>();
  tasks = input.required<Task[]>();

  items = computed(() => this.tasks().filter(t => t.status === this.col().key));

  dropped = output<CdkDragDrop<any, any, Task>>();
  edit = output<Task>();
  delete = output<Task>();
  add = output<void>();

}
