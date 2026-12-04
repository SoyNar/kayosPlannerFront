import { Component, inject, input } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { PlannerAssideComponent } from '../features/pages/planner-asside/planner-asside.component';
import { SidebarComponent } from './layout/sidebar/sidebar.component';
import { TopbarComponent } from './layout/topbar/topbar.component';
import { KayosAsideComponent } from './shared/kayos-aside/kayos-aside.component';
import { KayosAsideService } from './services/kayos-aside.service';
import { PageHeaderService } from './services/page-header.service';
import { PageActionComponent } from './shared/page-action/page-action.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, PlannerAssideComponent,SidebarComponent,TopbarComponent,KayosAsideComponent,PageActionComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
    readonly pageHeader = inject(PageHeaderService);
    kayosAsideService = inject(KayosAsideService);
  title = 'kayos-angular';
}
