import { Component, input } from '@angular/core';
import { PageAction } from '../../models/header-model';

@Component({
  selector: 'app-page-action',
  standalone: true,
  imports: [],
  templateUrl: './page-action.component.html',
  styleUrl: './page-action.component.scss'
})
export class PageActionComponent {

  action = input.required<PageAction>()

}
