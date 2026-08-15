import {
  Component,
  computed,
  DestroyRef,
  ElementRef,
  inject,
  signal,
} from '@angular/core';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
import { HOME_CONTENT } from '../../content/home-content';
import { LanguageService } from './language.service';
import { SUPPORTED_LANGUAGES } from './supported-languages';

@Component({
  selector: 'app-language-switcher',
  imports: [TranslatePipe],
  templateUrl: './language-switcher.html',
  styleUrl: './language-switcher.scss',
})
export class LanguageSwitcher {
  private readonly translate = inject(TranslateService);
  private readonly languageService = inject(LanguageService);
  private readonly sanitizer = inject(DomSanitizer);
  private readonly elementRef = inject(ElementRef<HTMLElement>);

  protected readonly nav = HOME_CONTENT.nav;
  protected readonly languages = SUPPORTED_LANGUAGES;
  protected readonly currentLang = this.translate.currentLang;
  protected readonly activeLanguage = computed(
    () => this.languages.find((lang) => lang.code === this.currentLang()) ?? this.languages[0],
  );
  protected readonly isOpen = signal(false);

  private readonly onDocumentClick = (event: MouseEvent) => {
    if (!this.elementRef.nativeElement.contains(event.target as Node)) {
      this.close();
    }
  };

  private readonly onKeydown = (event: KeyboardEvent) => {
    if (event.key === 'Escape') {
      this.close();
    }
  };

  constructor() {
    inject(DestroyRef).onDestroy(() => this.removeListeners());
  }

  protected toggle(): void {
    this.isOpen() ? this.close() : this.open();
  }

  protected selectLanguage(code: string): void {
    this.languageService.selectLanguage(code);
    this.close();
  }

  protected trustFlag(svg: string): SafeHtml {
    return this.sanitizer.bypassSecurityTrustHtml(svg);
  }

  private open(): void {
    this.isOpen.set(true);
    document.addEventListener('click', this.onDocumentClick);
    window.addEventListener('keydown', this.onKeydown);
  }

  private close(): void {
    this.isOpen.set(false);
    this.removeListeners();
  }

  private removeListeners(): void {
    document.removeEventListener('click', this.onDocumentClick);
    window.removeEventListener('keydown', this.onKeydown);
  }
}
