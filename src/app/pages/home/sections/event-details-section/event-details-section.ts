import { Component } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { HOME_CONTENT } from '../../../../content/home-content';
import { RevealOnScroll } from '../../../../shared/reveal-on-scroll';

@Component({
  selector: 'app-event-details-section',
  imports: [RevealOnScroll, TranslatePipe],
  templateUrl: './event-details-section.html',
  styleUrl: './event-details-section.scss',
})
export class EventDetailsSection {
  protected readonly content = HOME_CONTENT.eventDetails;
}
