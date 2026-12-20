import { ChangeDetectionStrategy, Component } from '@angular/core';

import { MetricCard, OVERVIEW_METRICS } from '@/entities/overview-metric';

@Component({
  selector: 'app-today-overview',
  imports: [MetricCard],
  template: `
    <section class="container" aria-labelledby="overview-title">
      <h2 id="overview-title" class="today-overview__title">Overview - Today</h2>
      <ul class="card-grid today-overview__grid" role="list">
        @for (metric of metrics; track metric.id) {
          <li><app-metric-card [metric]="metric" /></li>
        }
      </ul>
    </section>
  `,
  styles: `
    .today-overview__title {
      margin-block-end: 1.4375rem;
      color: var(--color-text-overview);
      font-size: 1.5rem;
      font-weight: 700;
      line-height: 1.2;
    }

    .today-overview__grid {
      row-gap: 1.5rem;
    }

    @media (max-width: 40em) {
      .today-overview__title {
        margin-block-end: 1.6875rem;
      }

      .today-overview__grid {
        row-gap: 1rem;
      }
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TodayOverview {
  protected readonly metrics = OVERVIEW_METRICS;
}
