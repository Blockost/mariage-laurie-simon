import type { Environment } from './environment.model';

/**
 * @file Production environment: what guests see on GitHub Pages. Set a section to
 * `'coming-soon'` or `'hidden'` while it's under construction, then rebuild. Used by
 * `ng build` and `ng serve --configuration production`.
 */

/** Build-time settings for the production build. */
export const environment = {
  sections: {
    location: 'visible',
    'event-details': 'visible',
    accommodations: 'visible',
    'dress-code': 'visible',
    faq: 'visible',
  },
} satisfies Environment;
