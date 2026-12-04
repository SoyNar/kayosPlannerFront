import { Component, input } from '@angular/core';

@Component({
  selector: 'app-page-header',
  standalone: true,
  imports: [],
  template: `
    <div class="page-header d-flex justify-content-between align-items-center flex-wrap gap-3 mb-4">
      <div>
        @if (eyebrow()) {
          <span class="page-eyebrow">{{ eyebrow() }}</span>
        }
        <h1 class="page-title m-0">{{ title() }}</h1>
        @if (subtitle()) {
          <p class="page-subtitle mb-0">{{ subtitle() }}</p>
        }
      </div>

      <div class="page-header__actions">
        <ng-content select="[actions]" />
      </div>
    </div>
  `,
  styleUrl: './page-header.component.scss',
})
export class PageHeaderComponent {

  eyebrow = input<string>('');
  title = input.required<string>();
  subtitle = input<string>('');

}
