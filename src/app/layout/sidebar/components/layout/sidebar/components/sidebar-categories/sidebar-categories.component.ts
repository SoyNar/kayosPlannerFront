import { Component, input } from '@angular/core';
import { Category } from '../../../../../../../../features/categories/models/category-model';

@Component({
  selector: 'app-sidebar-categories',
  standalone: true,
  imports: [],
  template: `
    <section class="sidebar-cats">
      <div class="sidebar-cats__head">
        <span class="sidebar-nav-title">CATEGORÍAS</span>
        <button class="sidebar-cats__add" type="button" aria-label="Agregar categoría">
          <i class="bi bi-plus-lg"></i>
        </button>
      </div>

      <ul class="sidebar-cats__list">
        @for (category of categories(); track category.id) {
          <li>
            <span class="cat-dot" [style.borderColor]="category.color"></span>
            {{ category.name }}
          </li>
        }
      </ul>
    </section>
  `,
  styleUrl: './sidebar-categories.component.scss',
})
export class SidebarCategoriesComponent {
  categories = input<Category[]>([]);
}