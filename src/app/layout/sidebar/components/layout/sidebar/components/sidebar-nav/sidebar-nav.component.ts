import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-sidebar-nav',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  template: `
    <div class="sidebar-nav-group">
      <span class="sidebar-nav-title">PLANIFICA A TU RITMO</span>
      <nav class="sidebar-nav">
        <a routerLink="/today" routerLinkActive="active"
           [routerLinkActiveOptions]="{ exact: true }" class="menu-link">
          <i class="bi bi-clock"></i><span>Hoy</span>
        </a>
        <a routerLink="/week" routerLinkActive="active" class="menu-link">
          <i class="bi bi-calendar3"></i><span>Mi semana</span>
        </a>
        <a routerLink="/tasks" routerLinkActive="active" class="menu-link">
          <i class="bi bi-check-square"></i><span>Mis tareas</span>
        </a>
        <a routerLink="/my-schedule" routerLinkActive="active" class="menu-link">
          <i class="bi bi-clock-history"></i><span>Mi horario</span>
        </a>
      </nav>
    </div>
  `,
  styleUrl: './sidebar-nav.component.scss',
})
export class SidebarNavComponent {}