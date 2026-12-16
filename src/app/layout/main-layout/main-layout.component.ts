import { Component, computed, inject } from '@angular/core';
import { PageHeaderService } from '../../services/page-header.service';
import { KayosAsideService } from '../../services/kayos-aside.service';
import { ActivatedRoute, ActivatedRouteSnapshot, NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { SidebarComponent } from '../sidebar/sidebar.component';
import { TopbarComponent } from '../topbar/topbar.component';
import { PageActionComponent } from '../../shared/page-action/page-action.component';
import { KayosAsideComponent } from '../../shared/kayos-aside/kayos-aside.component';
import { toSignal } from '@angular/core/rxjs-interop';
import { filter, map, startWith } from 'rxjs';
import { LayoutStateService } from '../../../features/schedule/services/layout-state.service';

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
  layoutState = inject(LayoutStateService);

  private router = inject(Router);


  private routeData = toSignal(
    this.router.events.pipe(
    filter(e => e instanceof NavigationEnd),
    startWith(null),
    map(() => this.deepestData())
    )
    ,{initialValue: {} as Record<string,unknown> }
  )

asideVisible = computed(() =>
    !this.routeData()['asideHidden'] && this.layoutState.asideOpen());

 private deepestData(): Record<string, unknown> {
    let snap: ActivatedRouteSnapshot | null = this.router.routerState.snapshot.root;
    while (snap.firstChild) snap = snap.firstChild;
    return snap.data;
  }

}
