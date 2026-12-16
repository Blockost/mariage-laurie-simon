import { Component, inject } from '@angular/core';
import { HOME_CONTENT } from '../../content/home-content';
import { SECTIONS_CONFIG } from '../../content/sections';
import { NavBar } from './nav-bar/nav-bar';
import { Hero } from './hero/hero';
import { OurStorySection } from './sections/our-story-section/our-story-section';
import { LocationSection } from './sections/location-section/location-section';
import { EventDetailsSection } from './sections/event-details-section/event-details-section';
import { AccommodationsSection } from './sections/accommodations-section/accommodations-section';
import { DressCodeSection } from './sections/dress-code-section/dress-code-section';
import { FaqSection } from './sections/faq-section/faq-section';
import { ComingSoonSection } from './sections/coming-soon-section/coming-soon-section';
import { Footer } from './footer/footer';

@Component({
  selector: 'app-home',
  imports: [
    NavBar,
    Hero,
    OurStorySection,
    LocationSection,
    EventDetailsSection,
    AccommodationsSection,
    DressCodeSection,
    FaqSection,
    ComingSoonSection,
    Footer,
  ],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
/**
 * The single page. Each section is rendered, replaced by a coming-soon placeholder, or
 * left out, according to its state in `SECTIONS_CONFIG`.
 */
export class Home {
  protected readonly sections = inject(SECTIONS_CONFIG);
  protected readonly content = HOME_CONTENT;
}
