import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { I18n } from '../../services/i18n.service';
import { EXPERIENCE } from '../../data/portfolio.data';
import { RevealDirective } from '../../shared/reveal.directive';
import { Icon } from '../icon/icon';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-experience',
  imports: [RevealDirective, Icon, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="section section--alt" id="experience">
      <div class="container">
        <div class="section-head" appReveal>
          <span class="eyebrow">03 · {{ i.t('exp.eyebrow') }}</span>
          <h2>{{ i.t('exp.title') }}</h2>
        </div>
        <ol class="timeline">
          @for (e of experience; track $index) {
            <li class="item" appReveal>
              <span class="node" aria-hidden="true"></span>
              <div class="card body">
                <div class="meta">
                  <span class="type">{{ i.tr(e.type) }}</span>
                  <span class="period">{{ i.tr(e.period) }}</span>
                </div>
                <h3>{{ i.tr(e.role) }}</h3>
                <p class="org">{{ e.organization }}</p>
                <ul>
                  @for (h of e.highlights; track $index) {
                    <li>{{ i.tr(h) }}</li>
                  }
                </ul>
                @if (e.projectId) {
                  <a class="more" [routerLink]="['/projects', e.projectId]">{{ i.t('exp.more') }} <app-icon name="arrow" [size]="16" /></a>
                }
              </div>
            </li>
          }
        </ol>
      </div>
    </section>
  `,
  styles: `
    .timeline { position: relative; display: grid; gap: 24px; padding-left: 36px; }
    .timeline::before { content: ''; position: absolute; left: 9px; top: 8px; bottom: 8px; width: 2px;
      background: linear-gradient(var(--copper), var(--mask) 70%, transparent); border-radius: 2px; }
    .item { position: relative; }
    .node { position: absolute; left: -36px; top: 26px; width: 20px; height: 20px; border-radius: 50%;
      background: radial-gradient(circle, var(--bg-2) 32%, var(--copper) 36%); box-shadow: 0 0 0 4px var(--bg-2); }
    .body { padding: 24px 28px; }
    .meta { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 8px; margin-bottom: 10px; }
    .type { font-family: var(--font-mono); font-size: .74rem; letter-spacing: .1em; text-transform: uppercase; color: var(--copper); }
    .period { font-family: var(--font-mono); font-size: .82rem; color: var(--muted); }
    h3 { font-size: 1.22rem; }
    .org { color: var(--mint); font-weight: 500; margin-top: 4px; }
    ul { margin-top: 14px; display: grid; gap: 8px; }
    ul li { position: relative; padding-left: 20px; color: var(--muted); }
    ul li::before { content: ''; position: absolute; left: 0; top: .7em; width: 8px; height: 2px; background: var(--copper); }
    .more { display: inline-flex; align-items: center; gap: 6px; margin-top: 16px; font-size: .9rem; font-weight: 600; color: var(--copper-2); }
    .more:hover { text-decoration: underline; }
    @media (max-width: 600px) { .timeline { padding-left: 28px; } .node { left: -28px; } .body { padding: 20px; } }
  `,
})
export class ExperienceSection {
  protected readonly i = inject(I18n);
  protected readonly experience = EXPERIENCE;
}
