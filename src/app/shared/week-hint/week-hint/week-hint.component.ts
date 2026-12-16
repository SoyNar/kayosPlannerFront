import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-week-hint',
  standalone: true,
  imports: [],
  templateUrl: './week-hint.component.html',
  styleUrl: './week-hint.component.scss'
})
export class WeekHintComponent {

  heading = input('Tu semana sin enredos');
  message = input.required<string>();
  actionLabel = input<string | null>('Ver alerta de ejemplo ')
  mascotSrc = input<string>('/img/kayos.svg')
  mascotAlt = input<string>('Kayos');


  action= output<void>();

  

}
