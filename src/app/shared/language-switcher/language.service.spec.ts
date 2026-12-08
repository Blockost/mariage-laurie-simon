import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Component } from '@angular/core';
import { provideTranslateService, TranslateService } from '@ngx-translate/core';

import { LanguageService } from './language.service';

/**
 * LanguageService reads window.localStorage inside afterNextRender, which only fires
 * once a component has actually rendered — so it's exercised through a trivial
 * host component rather than TestBed.inject() alone.
 */
@Component({ selector: 'app-test-host', template: '', imports: [] })
class TestHost {
  constructor(public readonly languageService: LanguageService) {}
}

describe('LanguageService', () => {
  /** Overrides the browser's preferred languages (jsdom defaults to en-US). */
  function setBrowserLanguages(languages: string[]): void {
    Object.defineProperty(window.navigator, 'languages', { value: languages, configurable: true });
  }

  afterEach(() => {
    window.localStorage.clear();
    delete (window.navigator as { languages?: unknown }).languages;
    document.documentElement.lang = '';
  });

  async function createHost(): Promise<{
    fixture: ComponentFixture<TestHost>;
    translate: TranslateService;
  }> {
    await TestBed.configureTestingModule({
      imports: [TestHost],
      providers: [provideTranslateService({ lang: 'fr', fallbackLang: 'fr' })],
    }).compileComponents();

    const fixture = TestBed.createComponent(TestHost);
    const translate = TestBed.inject(TranslateService);
    fixture.detectChanges();
    await fixture.whenStable();

    return { fixture, translate };
  }

  it('should use the saved language over the browser language', async () => {
    setBrowserLanguages(['fr-FR']);
    window.localStorage.setItem('preferredLang', 'en');
    const { translate } = await createHost();

    expect(translate.currentLang()).toBe('en');
  });

  it('should use the browser language when nothing is saved', async () => {
    setBrowserLanguages(['en-US', 'en']);
    const { translate } = await createHost();

    expect(translate.currentLang()).toBe('en');
    expect(window.localStorage.getItem('preferredLang')).toBeNull();
  });

  it('should use the first supported browser language', async () => {
    setBrowserLanguages(['es-ES', 'ca-ES', 'en']);
    const { translate } = await createHost();

    expect(translate.currentLang()).toBe('es-ct');
  });

  it('should fall back to French when no browser language is supported', async () => {
    setBrowserLanguages(['es-ES', 'de']);
    const { translate } = await createHost();

    expect(translate.currentLang()).toBe('fr');
  });

  it('should ignore an unsupported saved language', async () => {
    setBrowserLanguages(['de']);
    window.localStorage.setItem('preferredLang', 'xx');
    const { translate } = await createHost();

    expect(translate.currentLang()).toBe('fr');
  });

  it('should keep <html lang> in sync with the current language', async () => {
    setBrowserLanguages(['ca']);
    const { fixture } = await createHost();
    expect(document.documentElement.lang).toBe('ca');

    fixture.componentInstance.languageService.selectLanguage('en');
    TestBed.tick();
    expect(document.documentElement.lang).toBe('en');
  });

  it('selectLanguage() should switch language and persist the choice', async () => {
    const { fixture, translate } = await createHost();
    const useSpy = vi.spyOn(translate, 'use');

    fixture.componentInstance.languageService.selectLanguage('en');

    expect(useSpy).toHaveBeenCalledWith('en');
    expect(window.localStorage.getItem('preferredLang')).toBe('en');
  });
});
