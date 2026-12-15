import { Component, input } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { HOME_CONTENT } from '../../../../content/home-content';
import { SectionId } from '../../../../content/sections';
import { RevealOnScroll } from '../../../../shared/reveal-on-scroll';

/**
 * Placeholder shown instead of a section configured as `'coming-soon'`: the section's
 * real title and a "check back soon" message. It keeps the section's `id` so its nav
 * link still scrolls here.
 */
@Component({
  selector: 'app-coming-soon-section',
  imports: [RevealOnScroll, TranslatePipe],
  templateUrl: './coming-soon-section.html',
  styleUrl: './coming-soon-section.scss',
})
export class ComingSoonSection {
  /** Id of the section this placeholder stands in for, used as the DOM `id`. */
  readonly sectionId = input.required<SectionId>();
  /** Translation key of the section's title. */
  readonly title = input.required<string>();

  protected readonly content = HOME_CONTENT.comingSoon;
}
