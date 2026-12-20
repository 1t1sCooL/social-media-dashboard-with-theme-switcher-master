import { ChangeDetectionStrategy, Component, inject } from '@angular/core';

import { ThemeStore } from '../model/theme.store';

@Component({
  selector: 'app-theme-toggle',
  templateUrl: './theme-toggle.html',
  styleUrl: './theme-toggle.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ThemeToggle {
  protected readonly store = inject(ThemeStore);
}
