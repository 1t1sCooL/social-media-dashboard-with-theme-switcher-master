import { ChangeDetectionStrategy, Component } from '@angular/core';

import { FOLLOWER_STATS, FollowerCard } from '@/entities/follower-stat';

@Component({
  selector: 'app-follower-stats',
  imports: [FollowerCard],
  template: `
    <section class="container" aria-labelledby="followers-title">
      <h2 id="followers-title" class="visually-hidden">Followers by platform</h2>
      <ul class="card-grid" role="list">
        @for (stat of stats; track stat.platform) {
          <li><app-follower-card [stat]="stat" /></li>
        }
      </ul>
    </section>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FollowerStats {
  protected readonly stats = FOLLOWER_STATS;
}
