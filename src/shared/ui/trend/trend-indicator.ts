import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

import { TREND_LABEL, type TrendDirection } from '@/shared/lib/trend';

import iconDown from './assets/icon-down.svg';
import iconUp from './assets/icon-up.svg';

const TREND_ICON: Record<TrendDirection, string> = { up: iconUp, down: iconDown };

@Component({
  selector: 'app-trend-indicator',
  template: `
    <img class="trend__icon" [src]="icon()" alt="" width="8" height="4" />
    <span class="visually-hidden">{{ label() + ' ' }}</span>
    <ng-content />
  `,
  styleUrl: './trend-indicator.css',
  host: { '[attr.data-direction]': 'direction()' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TrendIndicator {
  readonly direction = input.required<TrendDirection>();

  protected readonly icon = computed(() => TREND_ICON[this.direction()]);
  protected readonly label = computed(() => TREND_LABEL[this.direction()]);
}
