import type { Environment } from './environment.model';

/**
 * @file Development environment, swapped in for `environment.ts` by `ng serve` (and
 * `ng build --configuration development`) via `fileReplacements` in `angular.json`.
 * Shows every section so work in progress stays visible locally.
 */

/** Build-time settings for the development build. */
export const environment = {
  sections: {
    location: 'visible',
    'event-details': 'coming-soon',
    accommodations: 'visible',
    'dress-code': 'coming-soon',
    faq: 'visible',
  },
} satisfies Environment;
