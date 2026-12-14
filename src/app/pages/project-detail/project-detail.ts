import { ChangeDetectionStrategy, Component, computed, effect, inject, input, signal } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';
import { PROFILE, PROJECTS } from '../../data/portfolio.data';
import { I18n } from '../../services/i18n.service';
import { githubHref } from '../../shared/github-link';
import { Icon } from '../../components/icon/icon';
import { Lightbox } from '../../components/lightbox/lightbox';

/** /projects/:id — full project page: thumbnails, overview, contributions, GitHub. */
@Component({
  selector: 'app-project-detail',
  imports: [RouterLink, Icon, Lightbox],
  templateUrl: './project-detail.html',
  styleUrl: './project-detail.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProjectDetail {
  protected readonly i = inject(I18n);
  private readonly title = inject(Title);

  /** Bound from the route parameter :id */
  readonly id = input<string>('');

  protected readonly index = computed(() => PROJECTS.findIndex((p) => p.id === this.id()));
  protected readonly project = computed(() => PROJECTS[this.index()]);
  protected readonly prev = computed(() => (this.index() > 0 ? PROJECTS[this.index() - 1] : null));
  protected readonly next = computed(() =>
    this.index() >= 0 && this.index() < PROJECTS.length - 1 ? PROJECTS[this.index() + 1] : null,
  );
  protected readonly repo = computed(() => githubHref(this.project()?.githubUrl ?? ''));
  protected readonly repoLabel = computed(() => this.repo().replace(/^https?:\/\/(www\.)?/, ''));

  protected readonly viewer = signal<number | null>(null);

  constructor() {
    effect(() => {
      const p = this.project();
      this.title.setTitle(p ? `${this.i.tr(p.title)} — ${PROFILE.name}` : PROFILE.name);
    });
    effect(() => {
      document.body.style.overflow = this.viewer() !== null ? 'hidden' : '';
    });
  }
}
