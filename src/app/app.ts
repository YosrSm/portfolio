import { ViewportScroller } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Footer } from './components/footer/footer';
import { Navbar } from './components/navbar/navbar';
import { I18n } from './services/i18n.service';
import { ThemeService } from './services/theme.service';

@Component({
  selector: 'app-root',
  imports: [Navbar, Footer, RouterOutlet],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <a class="skip" href="#main">{{ i.t('skip') }}</a>
    <app-navbar />
    <main id="main">
      <router-outlet />
    </main>
    <app-footer />
  `,
  styles: `
    .skip { position: absolute; left: -9999px; top: 8px; z-index: 200; background: var(--copper); color: #1a1006; padding: 8px 14px; border-radius: 8px; }
    .skip:focus { left: 8px; }
  `,
})
export class App {
  protected readonly i = inject(I18n);

  constructor() {
    inject(ThemeService); // applies saved / system theme
    // Keep anchor targets clear of the fixed navbar.
    inject(ViewportScroller).setOffset([0, 76]);
  }
}
