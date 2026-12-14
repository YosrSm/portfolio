import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { I18n } from '../../services/i18n.service';
import { EDUCATION } from '../../data/portfolio.data';
import { RevealDirective } from '../../shared/reveal.directive';
import { Icon } from '../icon/icon';

@Component({
  selector: 'app-education',
  imports: [RevealDirective, Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="section section--alt" id="education">
      <div class="container">
        <div class="section-head" appReveal>
          <span class="eyebrow">05 · {{ i.t('edu.eyebrow') }}</span>
          <h2>{{ i.t('edu.title') }}</h2>
        </div>
        <div class="grid">
          @for (e of education; track e.period; let first = $first) {
            <article class="card edu" [class.edu--main]="first" appReveal>
              <span class="edu__icon"><app-icon name="cap" [size]="22" /></span>
              <span class="period">{{ e.period }}</span>
              <h3>{{ i.tr(e.degree) }}</h3>
              <p class="school">{{ i.tr(e.school) }}</p>
              <p class="loc">{{ e.location }}</p>
            </article>
          }
        </div>
      </div>
    </section>
  `,
  styles: `
    .grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; }
    .edu { padding: 26px; display: flex; flex-direction: column; }
    .edu--main { border-color: rgba(217, 161, 90, .45); background: linear-gradient(160deg, rgba(217,161,90,.08), var(--surface) 60%); }
    .edu__icon { display: grid; place-items: center; width: 44px; height: 44px; border-radius: 12px; background: var(--copper-dim); color: var(--copper); }
    .period { margin-top: 18px; font-family: var(--font-mono); font-size: .82rem; color: var(--copper); }
    h3 { font-size: 1.12rem; margin-top: 8px; }
    .school { margin-top: 10px; color: var(--text); opacity: .9; }
    .loc { margin-top: auto; padding-top: 12px; color: var(--faint); font-size: .9rem; }
    @media (max-width: 900px) { .grid { grid-template-columns: 1fr; } }
  `,
})
export class EducationSection {
  protected readonly i = inject(I18n);
  protected readonly education = EDUCATION;
}
