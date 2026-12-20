import { ChangeDetectionStrategy, Component } from '@angular/core';

import { DashboardHeader } from '@/widgets/dashboard-header';
import { FollowerStats } from '@/widgets/follower-stats';
import { SiteFooter } from '@/widgets/site-footer';
import { TodayOverview } from '@/widgets/today-overview';

@Component({
  selector: 'app-dashboard-page',
  imports: [DashboardHeader, FollowerStats, TodayOverview, SiteFooter],
  template: `
    <app-dashboard-header />
    <main class="dashboard-page__main">
      <app-follower-stats />
      <app-today-overview class="dashboard-page__overview" />
    </main>
    <app-site-footer class="dashboard-page__footer" />
  `,
  styleUrl: './dashboard-page.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DashboardPage {}
