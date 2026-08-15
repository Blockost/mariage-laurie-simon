import { afterNextRender, inject, Injectable } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { SUPPORTED_LANGUAGES } from './supported-languages';

const STORAGE_KEY = 'preferredLang';

@Injectable({ providedIn: 'root' })
export class LanguageService {
  private readonly translate = inject(TranslateService);

  constructor() {
    afterNextRender(() => {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (
        saved &&
        saved !== this.translate.currentLang() &&
        SUPPORTED_LANGUAGES.some((lang) => lang.code === saved)
      ) {
        this.translate.use(saved).subscribe();
      }
    });
  }

  selectLanguage(code: string): void {
    this.translate.use(code).subscribe();
    window.localStorage.setItem(STORAGE_KEY, code);
  }
}
