import type { SectionsConfig } from '../app/content/sections';

/**
 * Shape shared by every environment file (`environment*.ts`). It lives in its own file
 * because `environment.ts` is swapped out by `fileReplacements` in development builds,
 * so nothing can be imported from it by the other environment files.
 */
export interface Environment {
  /** Visibility of each home-page section. */
  readonly sections: SectionsConfig;
}
