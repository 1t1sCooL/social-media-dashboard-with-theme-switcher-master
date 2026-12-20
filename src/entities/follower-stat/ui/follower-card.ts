import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

import { PlatformIcon } from '@/entities/platform';
import { formatCompact } from '@/shared/lib/format-number';
import { TrendIndicator } from '@/shared/ui/trend';

import type { FollowerStat } from '../model/follower-stat';

@Component({
  selector: 'app-follower-card',
  imports: [PlatformIcon, TrendIndicator],
  templateUrl: './follower-card.html',
  styleUrl: './follower-card.css',
  host: { '[attr.data-platform]': 'stat().platform' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FollowerCard {
  readonly stat = input.required<FollowerStat>();

  protected readonly count = computed(() => formatCompact(this.stat().count));
}
