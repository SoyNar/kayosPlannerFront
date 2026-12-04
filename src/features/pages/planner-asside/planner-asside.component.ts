import { Component, input } from '@angular/core';
import { AsideData } from '../../../app/models/planner-aside-moda';

@Component({
  selector: 'app-planner-asside',
  standalone: true,
  imports: [],
  templateUrl: './planner-asside.component.html',
  styleUrl: './planner-asside.component.scss'
})
export class PlannerAssideComponent {

  data = input.required<AsideData>()

}
