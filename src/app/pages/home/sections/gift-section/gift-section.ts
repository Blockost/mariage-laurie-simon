import { Component } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { HOME_CONTENT } from '../../../../content/home-content';
import { RevealOnScroll } from '../../../../shared/reveal-on-scroll';

@Component({
  selector: 'app-gift-section',
  imports: [RevealOnScroll, TranslatePipe],
  templateUrl: './gift-section.html',
  styleUrl: './gift-section.scss',
})
export class GiftSection {
  protected readonly content = HOME_CONTENT.gift;
}
