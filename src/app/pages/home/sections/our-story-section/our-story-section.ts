import { Component } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { HOME_CONTENT } from '../../../../content/home-content';
import { RevealOnScroll } from '../../../../shared/reveal-on-scroll';

/**
 * Introduces the couple right after the hero: a black and white photo next to a short text,
 * signed with their names. Always rendered (not a toggleable section). Its top edge fades
 * over the bottom of the hero, so the two sections join without a visible seam.
 */
@Component({
  selector: 'app-our-story-section',
  imports: [RevealOnScroll, TranslatePipe],
  templateUrl: './our-story-section.html',
  styleUrl: './our-story-section.scss',
})
export class OurStorySection {
  protected readonly content = HOME_CONTENT.ourStory;
  protected readonly signature = HOME_CONTENT.couple.names;
}
