import { GB } from 'country-flag-icons/string/3x2';
import { FR } from 'country-flag-icons/string/3x2';
import { ES_CT } from 'country-flag-icons/string/3x2';

export interface LanguageOption {
  readonly code: string;
  readonly nativeName: string;
  readonly flagSvg: string;
}

/**
 * Single source of truth for supported languages. To add one: import its flag
 * from 'country-flag-icons/string/3x2', add an entry below, and create a
 * matching public/i18n/{code}.json file.
 */
export const SUPPORTED_LANGUAGES: readonly LanguageOption[] = [
  { code: 'en', nativeName: 'English', flagSvg: GB },
  { code: 'fr', nativeName: 'Français', flagSvg: FR },
  { code: 'es-ct', nativeName: 'Català', flagSvg: ES_CT },
];
