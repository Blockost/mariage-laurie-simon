import { Component } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { HOME_CONTENT } from '../../../../content/home-content';
import { Accordion } from '../../../../shared/accordion/accordion';
import { RevealOnScroll } from '../../../../shared/reveal-on-scroll';

@Component({
  selector: 'app-faq-section',
  imports: [RevealOnScroll, Accordion, TranslatePipe],
  templateUrl: './faq-section.html',
  styleUrl: './faq-section.scss',
})
export class FaqSection {
  protected readonly content = HOME_CONTENT.faq;
}
