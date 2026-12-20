import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-site-footer',
  template: `
    <footer class="site-footer">
      <p>
        Challenge by
        <a href="https://www.frontendmentor.io?ref=challenge" target="_blank" rel="noopener noreferrer"
          >Frontend Mentor</a
        >. Coded by
        <a href="https://mmalabugin.ru/" target="_blank" rel="noopener noreferrer">1t1sCooL</a>.
      </p>
    </footer>
  `,
  styles: `
    .site-footer {
      padding: 1rem 1.5rem;
      color: var(--color-text-muted);
      font-size: 0.75rem;
      line-height: 1.5;
      text-align: center;
    }

    a {
      color: var(--color-text-strong);
      font-weight: 700;
      text-underline-offset: 0.1875rem;
    }

    a:hover {
      text-decoration: none;
    }

    a:focus-visible {
      outline: 0.125rem solid currentColor;
      outline-offset: 0.125rem;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SiteFooter {}
