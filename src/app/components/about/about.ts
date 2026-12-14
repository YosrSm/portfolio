import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { PROFILE } from '../../data/portfolio.data';
import { I18n } from '../../services/i18n.service';
import { RevealDirective } from '../../shared/reveal.directive';

@Component({
  selector: 'app-about',
  imports: [RevealDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="section section--alt" id="about">
      <div class="container">
        <div class="section-head" appReveal>
          <span class="eyebrow">01 · {{ i.t('about.eyebrow') }}</span>
          <h2>{{ i.tr(profile.aboutHeadline) }}</h2>
        </div>
        <div class="about">
          <div class="about__text" appReveal>
            @for (p of profile.summary; track $index) {
              <p>{{ i.tr(p) }}</p>
            }
          </div>
          <dl class="about__facts card" appReveal>
            @for (f of profile.quickFacts; track $index) {
              <div>
                <dt>{{ i.tr(f.label) }}</dt>
                <dd>{{ i.tr(f.value) }}</dd>
              </div>
            }
          </dl>
        </div>
      </div>
    </section>
  `,
  styles: `
    .about { display: grid; grid-template-columns: 1.5fr 1fr; gap: 48px; align-items: start; }
    .about__text { display: grid; gap: 18px; color: var(--muted); font-size: 1.05rem; }
    .about__text p:first-child { color: var(--text); font-size: 1.12rem; }
    .about__facts { margin: 0; padding: 8px 24px; }
    .about__facts div { padding: 16px 0; }
    .about__facts div + div { border-top: 1px dashed var(--border-strong); }
    dt { font-family: var(--font-mono); font-size: .75rem; letter-spacing: .12em; text-transform: uppercase; color: var(--copper); }
    dd { margin: 4px 0 0; font-weight: 500; }
    @media (max-width: 860px) { .about { grid-template-columns: 1fr; gap: 32px; } }
  `,
})
export class About {
  protected readonly i = inject(I18n);
  protected readonly profile = PROFILE;
}
