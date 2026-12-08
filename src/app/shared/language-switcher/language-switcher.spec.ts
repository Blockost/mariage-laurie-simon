import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideTranslateService, TranslateService } from '@ngx-translate/core';

import { LanguageSwitcher } from './language-switcher';
import { SUPPORTED_LANGUAGES } from './supported-languages';

describe('LanguageSwitcher', () => {
  let fixture: ComponentFixture<LanguageSwitcher>;
  let translate: TranslateService;

  function trigger(): HTMLButtonElement {
    return fixture.nativeElement.querySelector('.language-trigger');
  }

  function menu(): HTMLElement | null {
    return fixture.nativeElement.querySelector('.language-menu');
  }

  function options(): HTMLButtonElement[] {
    return Array.from(fixture.nativeElement.querySelectorAll('.language-option'));
  }

  /** Index in the picker of the language the switcher starts with (`en`). */
  const activeIndex = SUPPORTED_LANGUAGES.findIndex((lang) => lang.code === 'en');
  /** Index of another language, to test switching. */
  const otherIndex = SUPPORTED_LANGUAGES.findIndex((lang) => lang.code === 'fr');

  beforeEach(async () => {
    window.localStorage.clear();

    await TestBed.configureTestingModule({
      imports: [LanguageSwitcher],
      providers: [provideTranslateService({ lang: 'en', fallbackLang: 'en' })],
    }).compileComponents();

    fixture = TestBed.createComponent(LanguageSwitcher);
    translate = TestBed.inject(TranslateService);
    fixture.detectChanges();
  });

  afterEach(() => {
    window.localStorage.clear();
  });

  it('should create', () => {
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should show the active language flag and native name in the trigger', () => {
    expect(trigger().textContent?.trim()).toContain(SUPPORTED_LANGUAGES[activeIndex].nativeName);
    expect(trigger().querySelector('.flag-icon svg')).not.toBeNull();
  });

  it('should be collapsed by default', () => {
    expect(menu()).toBeNull();
    expect(trigger().getAttribute('aria-expanded')).toBe('false');
  });

  it('should open and list one option per supported language when the trigger is clicked', () => {
    trigger().click();
    fixture.detectChanges();

    expect(menu()).not.toBeNull();
    expect(trigger().getAttribute('aria-expanded')).toBe('true');
    expect(options().length).toBe(SUPPORTED_LANGUAGES.length);
    expect(options()[activeIndex].getAttribute('aria-selected')).toBe('true');
  });

  it('should switch language, persist the choice, and close when an option is clicked', () => {
    const useSpy = vi.spyOn(translate, 'use');

    trigger().click();
    fixture.detectChanges();
    options()[otherIndex].click();
    fixture.detectChanges();

    expect(useSpy).toHaveBeenCalledWith(SUPPORTED_LANGUAGES[otherIndex].code);
    expect(window.localStorage.getItem('preferredLang')).toBe(SUPPORTED_LANGUAGES[otherIndex].code);
    expect(menu()).toBeNull();
  });

  it('should cap the menu height and allow it to scroll, regardless of how many languages are configured', () => {
    trigger().click();
    fixture.detectChanges();

    const style = getComputedStyle(menu()!);
    expect(style.maxHeight).not.toBe('none');
    expect(style.overflowY).toBe('auto');
  });
});
