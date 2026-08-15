import {
  afterNextRender,
  Component,
  computed,
  ElementRef,
  inject,
  Injector,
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
  private readonly injector = inject(Injector);

  protected readonly nav = HOME_CONTENT.nav;
  protected readonly languages = SUPPORTED_LANGUAGES;
  protected readonly currentLang = this.translate.currentLang;
  protected readonly activeLanguage = computed(
    () => this.languages.find((lang) => lang.code === this.currentLang()) ?? this.languages[0],
  );
  protected readonly isOpen = signal(false);
  protected readonly opensUpward = signal(false);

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

    /**
     * Measure once Angular has actually rendered the menu (its height depends
     * on how many languages are configured, so it can't be assumed up front)
     * and flip above the trigger when there isn't enough room below for it.
     * afterNextRender (not a bare requestAnimationFrame) is required here: in
     * zoneless change detection there's no guarantee our own rAF wouldn't run
     * before Angular has actually patched the DOM for the `isOpen` change.
     */
    afterNextRender(
      () => {
        const menu = this.elementRef.nativeElement.querySelector('.language-menu');
        const trigger = this.elementRef.nativeElement.querySelector('.language-trigger');
        if (!menu || !trigger) {
          return;
        }

        const triggerRect = trigger.getBoundingClientRect();
        const spaceBelow = window.innerHeight - triggerRect.bottom;
        const spaceAbove = triggerRect.top;
        const menuHeight = menu.getBoundingClientRect().height;

        this.opensUpward.set(menuHeight > spaceBelow && spaceAbove > spaceBelow);
      },
      { injector: this.injector },
    );
  }

  private close(): void {
    this.isOpen.set(false);
    this.opensUpward.set(false);
  }
}
