import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Component } from '@angular/core';
import { provideTranslateService, TranslateService } from '@ngx-translate/core';

import { LanguageService } from './language.service';
import { SUPPORTED_LANGUAGES } from './supported-languages';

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
  afterEach(() => {
    window.localStorage.clear();
  });

  async function createHost(
    initialLang = 'en',
  ): Promise<{ fixture: ComponentFixture<TestHost>; translate: TranslateService }> {
    await TestBed.configureTestingModule({
      imports: [TestHost],
      providers: [provideTranslateService({ lang: initialLang, fallbackLang: initialLang })],
    }).compileComponents();

    const fixture = TestBed.createComponent(TestHost);
    const translate = TestBed.inject(TranslateService);
    fixture.detectChanges();
    await fixture.whenStable();

    return { fixture, translate };
  }

  it('should switch to the saved language on init when it differs from the current one and is supported', async () => {
    window.localStorage.setItem('preferredLang', SUPPORTED_LANGUAGES[0].code);
    /** Start from a different initial lang so the saved value genuinely differs. */
    const { translate } = await createHost('fr');

    expect(translate.currentLang()).toBe(SUPPORTED_LANGUAGES[0].code);
  });

  it('should leave the current language untouched when there is no saved language', async () => {
    const { fixture, translate } = await createHost('en');

    expect(fixture.componentInstance.languageService).toBeTruthy();
    expect(window.localStorage.getItem('preferredLang')).toBeNull();
    expect(translate.currentLang()).toBe('en');
  });

  it('should not call use() when the saved language is unsupported', async () => {
    window.localStorage.setItem('preferredLang', 'xx');
    const { translate } = await createHost();

    expect(translate.currentLang()).toBe('en');
  });

  it('selectLanguage() should switch language and persist the choice', async () => {
    const { fixture, translate } = await createHost();
    const useSpy = vi.spyOn(translate, 'use');

    fixture.componentInstance.languageService.selectLanguage(SUPPORTED_LANGUAGES[0].code);

    expect(useSpy).toHaveBeenCalledWith(SUPPORTED_LANGUAGES[0].code);
    expect(window.localStorage.getItem('preferredLang')).toBe(SUPPORTED_LANGUAGES[0].code);
  });
});
