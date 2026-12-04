import { Component, input, computed, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'app-progress-card',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [],
  template: `
    <section class="progress-card" role="status" aria-live="polite">
      <div class="progress-check" aria-hidden="true">
        <i class="bi bi-check-lg"></i>
      </div>

      <div class="progress-text">
        <h3>{{ title() }}</h3>
        <p>{{ subtitle() ?? (done() + ' de ' + total() + ' tareas completadas') }}</p>
      </div>

      <div class="progress-pct">{{ pct() }} %</div>

      <div class="progress-bar" role="progressbar"
           [attr.aria-valuenow]="pct()" aria-valuemin="0" aria-valuemax="100">
        <span [style.width.%]="pct()"></span>
      </div>
    </section>
  `,
  styles: [`
    .progress-card {
      display: flex;
      align-items: center;
      flex-wrap: wrap;
      gap: 16px 20px;
      margin-top: 20px;
      padding: 22px 24px;
      border-radius: var(--r);
      background: var(--dark);
      color: var(--paper);
      box-shadow: var(--shadow-sm);
    }

    .progress-check {
      width: 52px;
      height: 52px;
      display: grid;
      place-items: center;
      border-radius: 14px;
      background: var(--lime-soft);
      color: var(--dark);
      font-size: 1.4rem;
      flex-shrink: 0;
    }

    .progress-text { flex: 1; min-width: 180px; }

    .progress-text h3 {
      margin: 0;
      font-family: var(--font-head);
      font-size: 1.25rem;
      font-weight: 700;
      color: var(--paper);
    }

    .progress-text p {
      margin: 2px 0 0;
      font-size: 0.9rem;
      color: var(--paper);
      opacity: 0.7;
    }

    .progress-pct {
      font-size: 1.9rem;
      font-weight: 700;
      color: var(--lime-soft);
    }

    .progress-bar {
      width: 100%;
      height: 6px;
      border-radius: 999px;
      background: rgba(255, 255, 255, 0.18);
      overflow: hidden;
    }

    .progress-bar span {
      display: block;
      height: 100%;
      border-radius: 999px;
      background: var(--lime-ring);
      transition: width 0.3s ease;
    }

    @media (min-width: 768px) {
      .progress-bar { order: 5; flex-basis: 100%; }
    }
  `],
})
export class ProgressCardComponent {
  done = input(0);
  total = input(0);
  title = input('Un paso a la vez.');
  subtitle = input<string | undefined>(undefined);

  pct = computed(() => {
    const t = this.total();
    return t ? Math.round((this.done() / t) * 100) : 0;
  });
}