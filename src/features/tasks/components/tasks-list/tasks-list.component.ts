import { Component, input, output } from '@angular/core';
import { Task, TaskStatus } from '../../../../app/models/task-models';

const STATUS_LABEL: Record<TaskStatus, string> = {
  'pending': 'Pendiente',
  'in-progress': 'En progreso',
  'completed': 'Completada',
};
@Component({
  selector: 'app-tasks-list',
  standalone: true,
  imports: [],
  templateUrl: './tasks-list.component.html',
  styleUrl: './tasks-list.component.scss'
})
export class TasksListComponent {
tasks = input.required<Task[]>();
  edit = output<Task>();

  day(value: string): string {
    return this.parse(value).getDate().toString();
  }

  weekday(value: string): string {
    const short = new Intl.DateTimeFormat('es', { weekday: 'short' })
      .format(this.parse(value))
      .replace('.', '');
    return short.charAt(0).toUpperCase() + short.slice(1);
  }

  fullDate(value: string): string {
    return new Intl.DateTimeFormat('es', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    }).format(this.parse(value));
  }

  statusLabel(status: TaskStatus): string {
    return STATUS_LABEL[status];
  }

  // Se agrega T00:00:00 para que la fecha no cambie por la zona horaria
  private parse(value: string): Date {
    return new Date(value.length <= 10 ? value + 'T00:00:00' : value);
  }

}
