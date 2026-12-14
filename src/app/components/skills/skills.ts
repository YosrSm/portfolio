import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { I18n } from '../../services/i18n.service';
import { SKILLS } from '../../data/portfolio.data';
import { RevealDirective } from '../../shared/reveal.directive';
import { Icon } from '../icon/icon';

@Component({
  selector: 'app-skills',
  imports: [RevealDirective, Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="section" id="skills">
      <div class="container">
        <div class="section-head" appReveal>
          <span class="eyebrow">02 · {{ i.t('skills.eyebrow') }}</span>
          <h2>{{ i.t('skills.title') }}</h2>
          <p>{{ i.t('skills.intro') }}</p>
        </div>
        <div class="grid">
          @for (g of skills; track $index) {
            <article class="card skill" appReveal>
              <div class="skill__head">
                <span class="skill__icon"><app-icon [name]="g.icon" [size]="22" /></span>
                <h3>{{ i.tr(g.title) }}</h3>
              </div>
              <ul>
                @for (s of g.items; track $index) {
                  <li>{{ i.tr(s) }}</li>
                }
              </ul>
            </article>
          }
        </div>
      </div>
    </section>
  `,
  styles: `
    .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 20px; }
    .skill { padding: 26px; transition: border-color .25s ease, transform .25s ease; }
    .skill:hover { border-color: var(--border-strong); transform: translateY(-3px); }
    .skill__head { display: flex; align-items: center; gap: 14px; margin-bottom: 20px; }
    .skill__icon { display: grid; place-items: center; width: 44px; height: 44px; border-radius: 12px; background: var(--copper-dim); color: var(--copper); }
    h3 { font-size: 1.08rem; }
    ul { display: flex; flex-wrap: wrap; gap: 8px; }
    li { font-size: .88rem; padding: 6px 12px; border-radius: 8px; background: var(--surface-2); border: 1px solid var(--border); color: var(--text); }
  `,
})
export class Skills {
  protected readonly i = inject(I18n);
  protected readonly skills = SKILLS;
}
