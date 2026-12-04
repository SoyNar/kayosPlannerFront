import { Component } from '@angular/core';

@Component({
  selector: 'app-sidebar-promo',
  standalone: true,
  imports: [],
  template: `
    <div class="sidebar-promo">
    <span class="sidebar-promo__pill">TU ESPACIO, TU RITMO</span>
    <h2 class="sidebar-promo__title">Menos caos.<br>Más tú.</h2>
    <p class="sidebar-promo__text">Organiza. Enfócate. Avanza.</p>
  </div>
  `,
  styleUrl: './sidebar-promo.component.scss'
})
export class SidebarPromoComponent {

}
