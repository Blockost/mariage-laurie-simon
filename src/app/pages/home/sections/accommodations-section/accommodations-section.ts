import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, signal } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import {
  ACCOMMODATION_TYPES,
  ACCOMMODATIONS,
  Accommodation,
  AccommodationType,
  mapUrl,
  phoneHref,
  sortByDistance,
} from '../../../../content/accommodations';
import { HOME_CONTENT } from '../../../../content/home-content';
import { RevealOnScroll } from '../../../../shared/reveal-on-scroll';

/** How the accommodation cards are laid out. */
export type AccommodationsView = 'distance' | 'type';

/** An accommodation with the derived values its card displays. */
export interface AccommodationCard extends Accommodation {
  /** Translation keys of the type labels, in `types` order. */
  typeLabels: string[];
  mapUrl: string;
  phoneHref?: string;
}

/** Cards of one type, for the "by type" view. */
export interface AccommodationGroup {
  type: AccommodationType;
  cards: AccommodationCard[];
}

/**
 * Lists accommodations, sorted by distance or grouped by type (each group sorted by distance).
 * The "by type" view can be narrowed to a single type with toggle chips.
 */
@Component({
  selector: 'app-accommodations-section',
  imports: [NgTemplateOutlet, RevealOnScroll, TranslatePipe],
  templateUrl: './accommodations-section.html',
  styleUrl: './accommodations-section.scss',
})
export class AccommodationsSection {
  protected readonly content = HOME_CONTENT.accommodations;

  /** Current layout, switched by the view buttons. */
  protected readonly view = signal<AccommodationsView>('distance');

  /** Every card, nearest first. */
  protected readonly cards: AccommodationCard[] = sortByDistance(ACCOMMODATIONS).map(toCard);

  /** Non-empty groups in `ACCOMMODATION_TYPES` order; a card appears in each of its types. */
  protected readonly groups: AccommodationGroup[] = ACCOMMODATION_TYPES.map((type) => ({
    type,
    cards: this.cards.filter((card) => card.types.includes(type)),
  })).filter((group) => group.cards.length > 0);

  /** Type the "by type" view is narrowed to, or `null` to show every group. Kept across views. */
  protected readonly selectedType = signal<AccommodationType | null>(null);

  /** Groups shown in the "by type" view: only the selected type's, or all of them. */
  protected readonly visibleGroups = computed(() => {
    const selected = this.selectedType();
    return selected ? this.groups.filter((group) => group.type === selected) : this.groups;
  });

  /** Selects a type, or clears the selection when it is already selected. */
  protected toggleType(type: AccommodationType): void {
    this.selectedType.update((current) => (current === type ? null : type));
  }
}

/** Adds the display values derived from an accommodation's data. */
function toCard(accommodation: Accommodation): AccommodationCard {
  return {
    ...accommodation,
    typeLabels: accommodation.types.map((type) => HOME_CONTENT.accommodations.types[type]),
    mapUrl: mapUrl(accommodation),
    phoneHref: accommodation.phone ? phoneHref(accommodation.phone) : undefined,
  };
}
