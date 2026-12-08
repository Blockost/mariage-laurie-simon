import { GB } from 'country-flag-icons/string/3x2';
import { FR } from 'country-flag-icons/string/3x2';
import { ES_CT } from 'country-flag-icons/string/3x2';

export interface LanguageOption {
  readonly code: string;
  readonly nativeName: string;
  readonly flagSvg: string;
  /**
   * BCP 47 primary language subtag: set on `<html lang>` and matched against the
   * browser's preferred languages (e.g. `ca` matches `ca-ES`).
   */
  readonly langTag: string;
}

/**
 * Single source of truth for supported languages. To add one: import its flag
 * from 'country-flag-icons/string/3x2', add an entry below, and create a
 * matching public/i18n/{code}.json file. Order is the order shown in the picker.
 */
export const SUPPORTED_LANGUAGES: readonly LanguageOption[] = [
  { code: 'fr', nativeName: 'Français', flagSvg: FR, langTag: 'fr' },
  { code: 'en', nativeName: 'English', flagSvg: GB, langTag: 'en' },
  { code: 'es-ct', nativeName: 'Català', flagSvg: ES_CT, langTag: 'ca' },
];

/**
 * Language used for prerendering, as translation fallback, and for visitors whose
 * browser languages are all unsupported.
 */
export const DEFAULT_LANGUAGE = 'fr';

/**
 * Returns the code of the first supported language among the browser's preferred
 * language tags (in order), or `undefined` when none is supported.
 */
export function matchBrowserLanguage(browserTags: readonly string[]): string | undefined {
  for (const tag of browserTags) {
    const primary = tag.toLowerCase().split('-')[0];
    const match = SUPPORTED_LANGUAGES.find((lang) => lang.langTag === primary);
    if (match) {
      return match.code;
    }
  }
  return undefined;
}
