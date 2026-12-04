import { Component, input } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AsideData } from '../../models/planner-aside-moda';

@Component({
  selector: 'app-kayos-aside',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './kayos-aside.component.html',
  styleUrl: './kayos-aside.component.scss'
})
export class KayosAsideComponent {

    data = input<AsideData | null>(null);

}
