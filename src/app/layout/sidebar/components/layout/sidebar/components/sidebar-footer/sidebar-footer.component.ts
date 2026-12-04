import { Component } from '@angular/core';

@Component({
  selector: 'app-sidebar-footer',
  standalone: true,
  imports: [],
  template: `
    <footer class="sidebar-footer">
    <a routerLink="/settings" class="sidebar-footer__link">
      <i class="bi bi-sliders"></i><span>Configuración</span>
    </a>
    <a routerLink="/help" class="sidebar-footer__link">
      <i class="bi bi-question-circle"></i><span>Ayuda y soporte</span>
    </a>
  </footer>
  `,
  styleUrl:'./sidebar-footer.component.scss'
})
export class SidebarFooterComponent {

}
