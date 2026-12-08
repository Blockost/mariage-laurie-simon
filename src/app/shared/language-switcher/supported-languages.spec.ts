import { DEFAULT_LANGUAGE, matchBrowserLanguage, SUPPORTED_LANGUAGES } from './supported-languages';

describe('supported languages', () => {
  it('should have a default language that is supported', () => {
    expect(SUPPORTED_LANGUAGES.some((lang) => lang.code === DEFAULT_LANGUAGE)).toBe(true);
  });

  describe('matchBrowserLanguage()', () => {
    it.each([
      [['en-US'], 'en'],
      [['en'], 'en'],
      [['fr-FR', 'en'], 'fr'],
      [['fr-CA'], 'fr'],
      [['ca-ES'], 'es-ct'],
      [['CA'], 'es-ct'],
    ])('should map %j to %s', (tags, expected) => {
      expect(matchBrowserLanguage(tags)).toBe(expected);
    });

    it('should skip unsupported languages and use the first supported one', () => {
      expect(matchBrowserLanguage(['es-ES', 'de', 'en-GB', 'fr'])).toBe('en');
    });

    it('should not treat Spanish as Catalan', () => {
      expect(matchBrowserLanguage(['es-ES', 'es'])).toBeUndefined();
    });

    it('should return undefined when no language is given', () => {
      expect(matchBrowserLanguage([])).toBeUndefined();
    });
  });
});
