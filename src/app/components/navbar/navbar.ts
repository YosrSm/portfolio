import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  afterNextRender,
  computed,
  inject,
  signal,
} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink } from '@angular/router';
import { filter, map } from 'rxjs';
import { PROFILE } from '../../data/portfolio.data';
import { I18n } from '../../services/i18n.service';
import { ThemeService } from '../../services/theme.service';
import { NAV_SECTIONS } from '../../shared/nav';
import { Icon } from '../icon/icon';

@Component({
  selector: 'app-navbar',
  imports: [Icon, RouterLink],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '(window:scroll)': 'onScroll()' },
})
export class Navbar {
  protected readonly i = inject(I18n);
  protected readonly theme = inject(ThemeService);
  private readonly router = inject(Router);

  protected readonly sections = NAV_SECTIONS;
  protected readonly profile = PROFILE;
  protected readonly scrolled = signal(false);
  protected readonly open = signal(false);
  protected readonly active = signal('');

  private readonly url = toSignal(
    this.router.events.pipe(
      filter((e): e is NavigationEnd => e instanceof NavigationEnd),
      map((e) => e.urlAfterRedirects),
    ),
    { initialValue: this.router.url },
  );
  protected readonly onProject = computed(() => this.url().startsWith('/projects'));

  private observer?: IntersectionObserver;

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      this.onScroll();
      this.observe();
      const sub = this.router.events
        .pipe(filter((e) => e instanceof NavigationEnd))
        .subscribe(() => setTimeout(() => this.observe()));
      destroyRef.onDestroy(() => {
        sub.unsubscribe();
        this.observer?.disconnect();
      });
    });
  }

  /** Scroll-spy: highlight the section currently on screen (home page only). */
  private observe(): void {
    this.observer?.disconnect();
    this.active.set('');
    const targets = this.sections
      .map((s) => document.getElementById(s.id))
      .filter((el): el is HTMLElement => !!el);
    this.observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) this.active.set(e.target.id);
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    targets.forEach((t) => this.observer!.observe(t));
  }

  protected isActive(id: string): boolean {
    return this.onProject() ? id === 'projects' : this.active() === id;
  }

  protected onScroll(): void {
    this.scrolled.set(window.scrollY > 12);
    if (window.scrollY < 200 && !this.onProject()) this.active.set('');
  }

  protected toggle(): void {
    this.open.update((v) => !v);
  }

  protected close(): void {
    this.open.set(false);
  }
}
