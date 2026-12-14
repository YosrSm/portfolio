import { DOCUMENT, Injectable, effect, inject, signal } from '@angular/core';
import { Lang, Txt } from '../data/portfolio.data';
import { UI, UiKey } from '../i18n/ui.i18n';

const KEY = 'ys-lang';

@Injectable({ providedIn: 'root' })
export class I18n {
  private readonly doc = inject(DOCUMENT);
  readonly lang = signal<Lang>(this.initial());

  constructor() {
    effect(() => {
      const l = this.lang();
      this.doc.documentElement.lang = l;
      try {
        localStorage.setItem(KEY, l);
      } catch {}
    });
  }

  /** Translate a bilingual content value. */
  tr(v: Txt): string {
    return v[this.lang()];
  }

  /** Translate an interface label. */
  t(key: UiKey): string {
    return UI[key][this.lang()];
  }

  toggle(): void {
    this.lang.update((l) => (l === 'en' ? 'fr' : 'en'));
  }

  private initial(): Lang {
    try {
      const saved = localStorage.getItem(KEY);
      if (saved === 'en' || saved === 'fr') return saved;
    } catch {}
    return navigator.language?.toLowerCase().startsWith('fr') ? 'fr' : 'en';
  }
}
