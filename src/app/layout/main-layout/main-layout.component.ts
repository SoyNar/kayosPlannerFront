import { Component, inject } from '@angular/core';
import { PageHeaderService } from '../../services/page-header.service';
import { KayosAsideService } from '../../services/kayos-aside.service';
import { RouterOutlet } from '@angular/router';
import { SidebarComponent } from '../sidebar/sidebar.component';
import { TopbarComponent } from '../topbar/topbar.component';
import { PageActionComponent } from '../../shared/page-action/page-action.component';
import { KayosAsideComponent } from '../../shared/kayos-aside/kayos-aside.component';

@Component({
  selector: 'app-main-layout',
  standalone: true,
  imports: [RouterOutlet,
    SidebarComponent,
    TopbarComponent,
    PageActionComponent,
    KayosAsideComponent],
  templateUrl: './main-layout.component.html',
  styleUrl: './main-layout.component.scss'
})
export class MainLayoutComponent {

  pageHeader = inject(PageHeaderService);
  kayosAsideService = inject(KayosAsideService);

}
