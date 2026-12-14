import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PROFILE, PROJECTS } from '../../data/portfolio.data';
import { I18n } from '../../services/i18n.service';
import { RevealDirective } from '../../shared/reveal.directive';
import { Icon } from '../icon/icon';

/** Home-page project list: text-only cards, each opening /projects/<id>. */
@Component({
  selector: 'app-projects',
  imports: [RevealDirective, Icon, RouterLink],
  templateUrl: './projects.html',
  styleUrl: './projects.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Projects {
  protected readonly i = inject(I18n);
  protected readonly projects = PROJECTS;
  protected readonly githubProfile = PROFILE.links.github;
}
