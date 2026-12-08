import { afterNextRender, DOCUMENT, effect, inject, Injectable } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { DEFAULT_LANGUAGE, matchBrowserLanguage, SUPPORTED_LANGUAGES } from './supported-languages';

const STORAGE_KEY = 'preferredLang';

/**
 * Picks the language after first render (saved choice, then browser languages, then
 * the default), persists manual choices, and keeps `<html lang>` in sync.
 */
@Injectable({ providedIn: 'root' })
export class LanguageService {
  private readonly translate = inject(TranslateService);
  private readonly document = inject(DOCUMENT);

  constructor() {
    effect(() => {
      const code = this.translate.currentLang();
      const option = SUPPORTED_LANGUAGES.find((lang) => lang.code === code);
      if (option) {
        this.document.documentElement.lang = option.langTag;
      }
    });

    afterNextRender(() => {
      const initial = this.initialLanguage();
      if (initial !== this.translate.currentLang()) {
        this.translate.use(initial).subscribe();
      }
    });
  }

  selectLanguage(code: string): void {
    this.translate.use(code).subscribe();
    window.localStorage.setItem(STORAGE_KEY, code);
  }

  /** Saved choice if supported, else the first supported browser language, else the default. */
  private initialLanguage(): string {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved && SUPPORTED_LANGUAGES.some((lang) => lang.code === saved)) {
      return saved;
    }
    const browserTags = navigator.languages?.length ? navigator.languages : [navigator.language];
    return matchBrowserLanguage(browserTags) ?? DEFAULT_LANGUAGE;
  }
}
