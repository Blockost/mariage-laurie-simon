import { Component } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { HOME_CONTENT } from '../../../../content/home-content';
import { RevealOnScroll } from '../../../../shared/reveal-on-scroll';

@Component({
  selector: 'app-accommodations-section',
  imports: [RevealOnScroll, TranslatePipe],
  templateUrl: './accommodations-section.html',
  styleUrl: './accommodations-section.scss',
})
export class AccommodationsSection {
  protected readonly content = HOME_CONTENT.accommodations;
}
