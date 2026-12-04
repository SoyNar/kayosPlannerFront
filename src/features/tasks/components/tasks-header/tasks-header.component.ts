import { Component, input } from '@angular/core';

@Component({
  selector: 'app-tasks-header',
  standalone: true,
  imports: [],
  templateUrl: './tasks-header.component.html',
  styleUrl: './tasks-header.component.scss'
})
export class TasksHeaderComponent {

  title = input.required

}
