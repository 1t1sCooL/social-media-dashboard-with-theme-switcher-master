import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

import { type Platform, PLATFORMS } from '../model/platform';

@Component({
  selector: 'app-platform-icon',
  template: `<img [src]="meta().icon" [alt]="meta().label" [width]="meta().width" [height]="meta().height" />`,
  styles: `
    :host {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 1.25rem;
      height: 1.25rem;
      flex-shrink: 0;
    }

    img {
      display: block;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PlatformIcon {
  readonly platform = input.required<Platform>();

  protected readonly meta = computed(() => PLATFORMS[this.platform()]);
}
