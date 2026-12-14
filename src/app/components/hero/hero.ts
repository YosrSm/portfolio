import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { EXPERIENCE, PROFILE, PROJECTS } from '../../data/portfolio.data';
import { UiKey } from '../../i18n/ui.i18n';
import { I18n } from '../../services/i18n.service';
import { Icon } from '../icon/icon';

@Component({
  selector: 'app-hero',
  imports: [Icon, RouterLink],
  templateUrl: './hero.html',
  styleUrl: './hero.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Hero {
  protected readonly i = inject(I18n);
  protected readonly profile = PROFILE;
  /** Counted from the data, so they stay true when content changes. */
  protected readonly stats: { value: string; key: UiKey }[] = [
    { value: '2', key: 'hero.stat.pcbs' },
    { value: String(EXPERIENCE.filter((e) => e.type.en === 'Internship').length), key: 'hero.stat.internships' },
    { value: String(PROJECTS.length), key: 'hero.stat.projects' },
  ];
}
