import { Component } from '@angular/core';
import { HOME_CONTENT } from '../../../../content/home-content';
import { Accordion } from '../../../../shared/accordion/accordion';
import { RevealOnScroll } from '../../../../shared/reveal-on-scroll';

@Component({
  selector: 'app-faq-section',
  imports: [RevealOnScroll, Accordion],
  templateUrl: './faq-section.html',
  styleUrl: './faq-section.scss',
})
export class FaqSection {
  protected readonly content = HOME_CONTENT.faq;
}
