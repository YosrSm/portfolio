import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { I18n } from '../../services/i18n.service';
import { PROFILE } from '../../data/portfolio.data';
import { Icon } from '../icon/icon';

@Component({
  selector: 'app-footer',
  imports: [Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <footer>
      <div class="container inner">
        <p>© {{ year }} {{ profile.name }} · {{ i.tr(profile.title) }}</p>
        <div class="links">
          <a [href]="profile.links.linkedin" target="_blank" rel="noopener" aria-label="LinkedIn"><app-icon name="linkedin" [size]="18" /></a>
          <a [href]="profile.links.github" target="_blank" rel="noopener" aria-label="GitHub"><app-icon name="github" [size]="18" /></a>
          <a [href]="'mailto:' + profile.links.email" aria-label="Email"><app-icon name="mail" [size]="18" /></a>
          <a href="#" class="top" (click)="toTop($event)">{{ i.t('footer.top') }} ↑</a>
        </div>
      </div>
    </footer>
  `,
  styles: `
    footer { padding: 28px 0; border-top: 1px solid var(--border); }
    .inner { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 16px; }
    p { color: var(--faint); font-size: .9rem; }
    .links { display: flex; align-items: center; gap: 18px; color: var(--muted); }
    .links a:hover { color: var(--copper-2); }
    .top { font-size: .88rem; font-family: var(--font-mono); }
  `,
})
export class Footer {
  protected readonly i = inject(I18n);
  protected readonly profile = PROFILE;
  protected readonly year = new Date().getFullYear();

  protected toTop(e: Event): void {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
