/**
 * @file Guards translation completeness: every key used by the page must exist in
 * `en.json`, and every language listed in `COMPLETE_LANGUAGES` must define exactly
 * the same keys as English, each with a non-empty string.
 */
import en from '../../../public/i18n/en.json';
import esCt from '../../../public/i18n/es-ct.json';
import fr from '../../../public/i18n/fr.json';
import { HOME_CONTENT } from './home-content';

/** Languages that must stay in sync with English. */
const COMPLETE_LANGUAGES: Record<string, unknown> = { fr, 'es-ct': esCt };

/** Flattens a nested translation object into `path -> leaf value` (arrays by index). */
function flatten(value: unknown, prefix = '', out = new Map<string, unknown>()) {
  if (value !== null && typeof value === 'object') {
    for (const [key, child] of Object.entries(value)) {
      flatten(child, prefix ? `${prefix}.${key}` : key, out);
    }
  } else {
    out.set(prefix, value);
  }
  return out;
}

describe('translations', () => {
  const enEntries = flatten(en);
  const enKeys = [...enEntries.keys()];

  it('defines every key referenced by HOME_CONTENT in en.json', () => {
    const usedKeys = [...flatten(HOME_CONTENT).values()] as string[];
    expect(usedKeys.filter((key) => !enEntries.has(key))).toEqual([]);
  });

  it('has a non-empty string for every en.json key', () => {
    expect(enKeys.filter((key) => !isNonEmptyString(enEntries.get(key)))).toEqual([]);
  });

  describe.each(Object.entries(COMPLETE_LANGUAGES))('%s', (_lang, translations) => {
    const entries = flatten(translations);

    it('defines every en.json key', () => {
      expect(enKeys.filter((key) => !entries.has(key))).toEqual([]);
    });

    it('defines no key absent from en.json', () => {
      expect([...entries.keys()].filter((key) => !enEntries.has(key))).toEqual([]);
    });

    it('has a non-empty string for every key', () => {
      expect([...entries.keys()].filter((key) => !isNonEmptyString(entries.get(key)))).toEqual(
        [],
      );
    });
  });
});

/** Whether a translation leaf is a usable, non-blank string. */
function isNonEmptyString(value: unknown): boolean {
  return typeof value === 'string' && value.trim().length > 0;
}
