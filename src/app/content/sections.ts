import { InjectionToken } from '@angular/core';
import { environment } from '../../environments/environment';

/**
 * Ids of the toggleable home-page sections, in page order. Each id is also the
 * section's DOM `id` and its nav-link fragment.
 */
export const SECTION_IDS = [
  'location',
  'event-details',
  'accommodations',
  'dress-code',
  'faq',
] as const;

/** Id of a toggleable home-page section. */
export type SectionId = (typeof SECTION_IDS)[number];

/**
 * How a section appears to guests:
 * - `visible`: rendered normally, with its nav link;
 * - `coming-soon`: replaced by a placeholder (real title + "coming soon" message), nav link kept;
 * - `hidden`: not rendered at all, and its nav link is removed.
 */
export type SectionVisibility = 'visible' | 'coming-soon' | 'hidden';

/** Visibility of every section. Being a `Record`, a missing or misspelled section won't compile. */
export type SectionsConfig = Readonly<Record<SectionId, SectionVisibility>>;

/**
 * Section visibility for the current build, read from the active environment file.
 * Components inject this token rather than importing `environment` directly, so tests
 * can override it.
 */
export const SECTIONS_CONFIG = new InjectionToken<SectionsConfig>('SECTIONS_CONFIG', {
  providedIn: 'root',
  factory: () => environment.sections,
});
