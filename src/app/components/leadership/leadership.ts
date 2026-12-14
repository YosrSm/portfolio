import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { I18n } from '../../services/i18n.service';
import { LEADERSHIP } from '../../data/portfolio.data';
import { RevealDirective } from '../../shared/reveal.directive';
import { Icon } from '../icon/icon';

@Component({
  selector: 'app-leadership',
  imports: [RevealDirective, Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="section" id="leadership">
      <div class="container">
        <div class="section-head" appReveal>
          <span class="eyebrow">06 · {{ i.t('lead.eyebrow') }}</span>
          <h2>{{ i.t('lead.title') }}</h2>
          <p>{{ i.t('lead.intro') }}</p>
        </div>
        <div class="grid">
          @for (l of leadership; track l.year) {
            <article class="card lead" appReveal>
              <div class="lead__head">
                <span class="lead__icon"><app-icon name="users" [size]="22" /></span>
                <span class="year">{{ l.year }}</span>
              </div>
              <ul>
                @for (r of l.roles; track $index) {
                  <li>{{ i.tr(r) }}</li>
                }
              </ul>
            </article>
          }
        </div>
      </div>
    </section>
  `,
  styles: `
    .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 20px; }
    .lead { padding: 26px; }
    .lead__head { display: flex; align-items: center; gap: 14px; margin-bottom: 16px; }
    .lead__icon { display: grid; place-items: center; width: 44px; height: 44px; border-radius: 12px; background: var(--mask-dim); color: var(--mint); }
    .year { font-family: var(--font-display); font-size: 1.6rem; font-weight: 700; color: var(--copper); }
    ul { display: grid; gap: 10px; }
    li { position: relative; padding-left: 20px; color: var(--text); }
    li::before { content: ''; position: absolute; left: 0; top: .7em; width: 8px; height: 2px; background: var(--copper); }
  `,
})
export class LeadershipSection {
  protected readonly i = inject(I18n);
  protected readonly leadership = LEADERSHIP;
}
