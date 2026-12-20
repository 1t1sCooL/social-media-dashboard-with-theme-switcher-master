import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

import { PlatformIcon } from '@/entities/platform';
import { formatCompact } from '@/shared/lib/format-number';
import { TrendIndicator } from '@/shared/ui/trend';

import type { OverviewMetric } from '../model/overview-metric';

@Component({
  selector: 'app-metric-card',
  imports: [PlatformIcon, TrendIndicator],
  templateUrl: './metric-card.html',
  styleUrl: './metric-card.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MetricCard {
  readonly metric = input.required<OverviewMetric>();

  protected readonly value = computed(() => formatCompact(this.metric().value));
}
