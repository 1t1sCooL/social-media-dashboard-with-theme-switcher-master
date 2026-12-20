import { ChangeDetectionStrategy, Component } from '@angular/core';

import { TOTAL_FOLLOWERS } from '@/entities/follower-stat';
import { ThemeToggle } from '@/features/theme-switch';
import { formatThousands } from '@/shared/lib/format-number';

@Component({
  selector: 'app-dashboard-header',
  imports: [ThemeToggle],
  template: `
    <header class="dashboard-header container">
      <div class="dashboard-header__heading">
        <h1 class="dashboard-header__title">Social Media Dashboard</h1>
        <p class="dashboard-header__total">Total Followers: {{ totalFollowers }}</p>
      </div>
      <app-theme-toggle class="dashboard-header__toggle" />
    </header>
  `,
  styleUrl: './dashboard-header.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DashboardHeader {
  protected readonly totalFollowers = formatThousands(TOTAL_FOLLOWERS);
}
