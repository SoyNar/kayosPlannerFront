import { Component, inject } from '@angular/core';
import { TaskStateService } from '../../services/task-state.service';

@Component({
  selector: 'app-task-filters',
  standalone: true,
  imports: [],
  templateUrl: './task-filters.component.html',
  styleUrl: './task-filters.component.scss'
})
export class TaskFiltersComponent {

  state = inject(TaskStateService)

}
