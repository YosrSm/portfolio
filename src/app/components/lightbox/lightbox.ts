import { ChangeDetectionStrategy, Component, computed, inject, input, output } from '@angular/core';
import { ProjectImage } from '../../data/portfolio.data';
import { I18n } from '../../services/i18n.service';
import { Icon } from '../icon/icon';

@Component({
  selector: 'app-lightbox',
  imports: [Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '(document:keydown)': 'onKey($event)' },
  template: `
    <div class="backdrop" (click)="closed.emit()" role="dialog" aria-modal="true" [attr.aria-label]="title()">
      <figure (click)="$event.stopPropagation()">
        <img [src]="current().src" [alt]="i.tr(current().caption)" />
        <figcaption>
          <span>{{ i.tr(current().caption) }}</span>
          <span class="count">{{ index() + 1 }} / {{ images().length }}</span>
        </figcaption>
      </figure>
      <button class="icon-btn ctl close" type="button" (click)="closed.emit()" [attr.aria-label]="i.t('lightbox.close')"><app-icon name="close" /></button>
      @if (images().length > 1) {
        <button class="icon-btn ctl prev" type="button" (click)="step(-1, $event)" [attr.aria-label]="i.t('lightbox.prev')"><app-icon name="left" /></button>
        <button class="icon-btn ctl next" type="button" (click)="step(1, $event)" [attr.aria-label]="i.t('lightbox.next')"><app-icon name="right" /></button>
      }
    </div>
  `,
  styles: `
    .backdrop { position: fixed; inset: 0; z-index: 100; background: rgba(3, 8, 6, .92); backdrop-filter: blur(6px);
      display: grid; place-items: center; padding: 64px 72px; animation: fade .2s ease; }
    @keyframes fade { from { opacity: 0 } }
    figure { margin: 0; max-width: min(1100px, 100%); max-height: 100%; display: flex; flex-direction: column; gap: 14px; }
    img { max-height: calc(100vh - 180px); width: auto; max-width: 100%; margin: 0 auto; border-radius: 10px; background: #c9ccd8; object-fit: contain; }
    figcaption { display: flex; justify-content: space-between; gap: 16px; color: #c5d3cc; font-size: .92rem; }
    .count { font-family: var(--font-mono); color: #8aa197; }
    .ctl { position: fixed; background: rgba(15, 29, 24, .85); color: #e8f0ec; border-color: #2b5144; }
    .close { top: 18px; right: 18px; }
    .prev { left: 18px; top: 50%; transform: translateY(-50%); }
    .next { right: 18px; top: 50%; transform: translateY(-50%); }
    .prev:hover, .next:hover { transform: translateY(-50%); }
    @media (max-width: 640px) { .backdrop { padding: 64px 12px; } .prev, .next { top: auto; bottom: 18px; transform: none; } .prev:hover, .next:hover { transform: none; } }
  `,
})
export class Lightbox {
  protected readonly i = inject(I18n);
  readonly images = input.required<ProjectImage[]>();
  readonly title = input<string>('Image viewer');
  readonly index = input<number>(0);
  readonly indexChange = output<number>();
  readonly closed = output<void>();

  protected readonly current = computed(() => this.images()[this.index()] ?? this.images()[0]);

  protected step(delta: number, event?: Event): void {
    event?.stopPropagation();
    const n = this.images().length;
    this.indexChange.emit((this.index() + delta + n) % n);
  }

  protected onKey(e: KeyboardEvent): void {
    if (e.key === 'Escape') this.closed.emit();
    else if (e.key === 'ArrowRight') this.step(1);
    else if (e.key === 'ArrowLeft') this.step(-1);
  }
}
