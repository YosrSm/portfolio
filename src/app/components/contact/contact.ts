import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { I18n } from '../../services/i18n.service';
import { PROFILE } from '../../data/portfolio.data';
import { RevealDirective } from '../../shared/reveal.directive';
import { Icon } from '../icon/icon';

@Component({
  selector: 'app-contact',
  imports: [RevealDirective, Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="section section--alt" id="contact">
      <div class="container">
        <div class="box card" appReveal>
          <div class="box__copy">
            <span class="eyebrow-c">07 · {{ i.t('contact.eyebrow') }}</span>
            <h2>{{ i.t('contact.title') }}</h2>
            <p>{{ i.t('contact.text') }}</p>
            <div class="cta">
              <a class="btn btn--primary" [href]="'mailto:' + links.email"><app-icon name="mail" [size]="18" /> {{ i.t('contact.email') }}</a>
              <a class="btn btn--ghost" [href]="links.cv" target="_blank" rel="noopener"><app-icon name="download" [size]="18" /> {{ i.t('hero.downloadCv') }}</a>
            </div>
          </div>
          <ul class="channels">
            <li>
              <a [href]="'mailto:' + links.email">
                <span class="ch-icon"><app-icon name="mail" /></span>
                <span><small>{{ i.t('contact.emailLabel') }}</small>{{ links.email }}</span>
              </a>
            </li>
            <li>
              <a [href]="'mailto:' + links.ieeeEmail">
                <span class="ch-icon"><app-icon name="mail" /></span>
                <span><small>{{ i.t('contact.ieeeLabel') }}</small>{{ links.ieeeEmail }}</span>
              </a>
            </li>
            @if (links.showPhone) {
              <li>
                <a [href]="'tel:' + links.phone.replaceAll(' ', '')">
                  <span class="ch-icon"><app-icon name="phone" /></span>
                  <span><small>{{ i.t('contact.phoneLabel') }}</small>{{ links.phone }}</span>
                </a>
              </li>
            }
            <li>
              <a [href]="links.linkedin" target="_blank" rel="noopener">
                <span class="ch-icon"><app-icon name="linkedin" /></span>
                <span><small>LinkedIn</small>in/yosr-smaoui</span>
              </a>
            </li>
            <li>
              <a [href]="links.github" target="_blank" rel="noopener">
                <span class="ch-icon"><app-icon name="github" /></span>
                <span><small>GitHub</small>github.com/YosrSm</span>
              </a>
            </li>
          </ul>
        </div>
      </div>
    </section>
  `,
  styles: `
    .box { display: grid; grid-template-columns: 1.2fr 1fr; gap: 40px; padding: 48px; position: relative; overflow: hidden;
      background: radial-gradient(ellipse 60% 80% at 0% 0%, rgba(217,161,90,.12), transparent 60%), var(--surface); }
    .eyebrow-c { font-family: var(--font-mono); font-size: .8rem; letter-spacing: .14em; text-transform: uppercase; color: var(--copper); }
    h2 { font-size: clamp(1.8rem, 3.2vw, 2.4rem); margin-top: 12px; }
    .box__copy p { color: var(--muted); margin-top: 16px; font-size: 1.05rem; }
    .cta { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 28px; }
    .channels { display: grid; gap: 12px; align-content: center; }
    .channels a { display: flex; align-items: center; gap: 14px; padding: 14px 16px; border-radius: 12px;
      border: 1px solid var(--border); background: var(--hover); transition: border-color .2s ease, transform .2s ease; word-break: break-word; }
    .channels a:hover { border-color: var(--copper); transform: translateX(4px); }
    .ch-icon { display: grid; place-items: center; flex-shrink: 0; width: 40px; height: 40px; border-radius: 10px; background: var(--copper-dim); color: var(--copper); }
    small { display: block; font-family: var(--font-mono); font-size: .7rem; letter-spacing: .1em; text-transform: uppercase; color: var(--faint); }
    @media (max-width: 860px) { .box { grid-template-columns: 1fr; padding: 28px; } }
  `,
})
export class Contact {
  protected readonly i = inject(I18n);
  protected readonly links = PROFILE.links;
}
