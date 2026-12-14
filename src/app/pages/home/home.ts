import { ChangeDetectionStrategy, Component, effect, inject } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { About } from '../../components/about/about';
import { Contact } from '../../components/contact/contact';
import { EducationSection } from '../../components/education/education';
import { ExperienceSection } from '../../components/experience/experience';
import { Hero } from '../../components/hero/hero';
import { LeadershipSection } from '../../components/leadership/leadership';
import { Projects } from '../../components/projects/projects';
import { Skills } from '../../components/skills/skills';
import { PROFILE } from '../../data/portfolio.data';
import { I18n } from '../../services/i18n.service';

/** Home page: sections in the order recruiters scan them. */
@Component({
  selector: 'app-home',
  imports: [Hero, About, Skills, ExperienceSection, Projects, EducationSection, LeadershipSection, Contact],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-hero />
    <app-about />
    <app-skills />
    <app-experience />
    <app-projects />
    <app-education />
    <app-leadership />
    <app-contact />
  `,
})
export class Home {
  constructor() {
    const i = inject(I18n);
    const title = inject(Title);
    effect(() => title.setTitle(`${PROFILE.name} — ${i.tr(PROFILE.title)}`));
  }
}
