import { ChangeDetectionStrategy, Component } from '@angular/core';

import { DashboardPage } from '@/pages/dashboard';

@Component({
  selector: 'app-root',
  imports: [DashboardPage],
  template: `<app-dashboard-page />`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {}
