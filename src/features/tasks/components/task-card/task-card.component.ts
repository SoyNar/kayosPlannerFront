import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { DatePipe } from '@angular/common';
import { Task, TaskStatus } from '../../../../app/models/task-models';

@Component({
  selector: 'app-task-card',
  standalone: true,
  imports: [DatePipe],
  templateUrl: './task-card.component.html',
  styleUrl: './task-card.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class TaskCardComponent {

  task = input.required<Task>();
  status = input.required<TaskStatus>();

  edit = output<Task>();
  delete = output<Task>();


  cssFor(): string {
    return this.status() === 'completed' ? 'done'
      : this.status() === 'in-progress' ? 'progress'
      : 'pending';
  }

}
