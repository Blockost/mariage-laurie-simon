import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideTranslateService } from '@ngx-translate/core';

import { ACCOMMODATIONS } from '../../../../content/accommodations';
import { HOME_CONTENT } from '../../../../content/home-content';
import { AccommodationsSection } from './accommodations-section';

describe('AccommodationsSection', () => {
  let fixture: ComponentFixture<AccommodationsSection>;
  let element: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AccommodationsSection],
      providers: [provideTranslateService({})],
    }).compileComponents();

    fixture = TestBed.createComponent(AccommodationsSection);
    element = fixture.nativeElement;
    await fixture.whenStable();
  });

  /** The view-switch buttons: [by distance, by type]. */
  const buttons = () => [...element.querySelectorAll<HTMLButtonElement>('.view-switch button')];

  /** Card titles in display order. */
  const titles = () =>
    [...element.querySelectorAll('.card-title')].map((t) => t.textContent?.trim());

  it('shows every accommodation once, nearest first, in the default view', () => {
    expect(buttons().map((b) => b.getAttribute('aria-pressed'))).toEqual(['true', 'false']);
    expect(element.querySelectorAll('h3.card-title').length).toBe(ACCOMMODATIONS.length);
    expect(titles()[0]).toBe('Camping Le Rotja');
    expect(titles().at(-1)).toBe('Domaine de la Tannerie');
  });

  it('groups cards by type, in type order, with multi-type places in each group', async () => {
    buttons()[1].click();
    await fixture.whenStable();

    expect(buttons()[1].getAttribute('aria-pressed')).toBe('true');
    const groups = [...element.querySelectorAll('.group')];
    expect(groups.map((g) => g.querySelector('.group-title')?.textContent?.trim())).toEqual([
      HOME_CONTENT.accommodations.types.camping,
      HOME_CONTENT.accommodations.types.gite,
      HOME_CONTENT.accommodations.types.guesthouse,
      HOME_CONTENT.accommodations.types.hotel,
    ]);
    const multiType = ACCOMMODATIONS.filter((a) => a.types.length > 1).length;
    expect(element.querySelectorAll('h4.card-title').length).toBe(
      ACCOMMODATIONS.length + multiType,
    );
    const campings = [...groups[0].querySelectorAll('.card-title')].map((t) => t.textContent);
    expect(campings[0]).toBe('Camping Le Rotja');
  });

  /** The type filter chips, in type order. */
  const chips = () => [...element.querySelectorAll<HTMLButtonElement>('.type-filter button')];

  /** Indexes of the selected chips. */
  const selectedChips = () =>
    chips().flatMap((chip, index) => (chip.classList.contains('selected') ? [index] : []));

  /** Clicks a button and waits for the view to update. */
  const click = async (button: HTMLButtonElement) => {
    button.click();
    await fixture.whenStable();
  };

  /** Number of accommodations that have a type. */
  const countOf = (type: string) =>
    ACCOMMODATIONS.filter((a) => a.types.some((t) => t === type)).length;

  describe('type filter', () => {
    beforeEach(async () => {
      await click(buttons()[1]);
    });

    it('is only shown in the "by type" view', async () => {
      expect(chips().length).toBe(4);
      await click(buttons()[0]);
      expect(element.querySelector('.type-filter')).toBeNull();
    });

    it('labels each chip with its type and its number of places, none selected', () => {
      const types = ['camping', 'gite', 'guesthouse', 'hotel'] as const;
      expect(chips().map((c) => c.firstChild?.textContent?.trim())).toEqual(
        types.map((type) => HOME_CONTENT.accommodations.types[type]),
      );
      expect(chips().map((c) => c.querySelector('.type-filter-count')?.textContent)).toEqual(
        types.map((type) => String(countOf(type))),
      );
      expect(selectedChips()).toEqual([]);
      expect(element.querySelectorAll('.group').length).toBe(4);
    });

    it('shows only the selected type, without a group heading, nearest first', async () => {
      await click(chips()[1]);

      expect(selectedChips()).toEqual([1]);
      expect(element.querySelector('.group-title')).toBeNull();
      expect(element.querySelectorAll('h4.card-title').length).toBe(0);
      expect(element.querySelectorAll('h3.card-title').length).toBe(countOf('gite'));
      expect(titles()).toContain('Mas d’en Benissac');
      expect(titles()).not.toContain('Camping Le Rotja');
      expect(titles()[0]).toBe('Domaine de Cercet');
    });

    it('selects one type at a time and clears it when clicked again', async () => {
      await click(chips()[1]);
      await click(chips()[3]);
      expect(selectedChips()).toEqual([3]);
      expect(titles().length).toBe(countOf('hotel'));

      await click(chips()[3]);
      expect(selectedChips()).toEqual([]);
      expect(element.querySelectorAll('.group-title').length).toBe(4);
    });

    it('keeps the selection when switching views, without filtering the distance view', async () => {
      await click(chips()[0]);
      await click(buttons()[0]);
      expect(titles().length).toBe(ACCOMMODATIONS.length);

      await click(buttons()[1]);
      expect(selectedChips()).toEqual([0]);
      expect(titles().length).toBe(countOf('camping'));
    });
  });

  /** The rendered card for an accommodation name. */
  const card = (name: string) =>
    [...element.querySelectorAll('.card')].find(
      (c) => c.querySelector('.card-title')?.textContent?.trim() === name,
    )!;

  it('links Google Maps, phone and website, and hides missing phone or website', () => {
    const rotja = card('Camping Le Rotja');
    const hrefs = [...rotja.querySelectorAll('a')].map((a) => a.getAttribute('href'));
    expect(hrefs).toEqual([
      'https://maps.app.goo.gl/PXuRKvNE774s3Lou8',
      'tel:+33468965275',
      'https://www.camping-lerotja.com',
    ]);
    expect(rotja.querySelector('.card-map-link')?.textContent?.trim()).toBe(
      HOME_CONTENT.accommodations.mapLink,
    );
    expect(rotja.querySelector('.card-travel-time')?.textContent?.trim()).toBe(
      HOME_CONTENT.accommodations.travelTime,
    );

    expect(card('Domaine de Cercet').querySelectorAll('a').length).toBe(2);
    expect(card('Nature et vallon').querySelector('a[href^="tel:"]')).toBeNull();
    expect(card('Camping Mas de Lastourg').querySelector('a')?.getAttribute('href')).toBe(
      'https://maps.app.goo.gl/cmL5dSVvLQ4Cnek9A',
    );
  });

  it('shows the address on one line', () => {
    expect(card('Camping Las Closes').querySelector('.card-address')?.textContent?.trim()).toBe(
      'Route de Fillols, 66820 Corneilla-de-Conflent',
    );
  });

  it('shows the local photo as a decorative image', () => {
    const img = card('Camping Las Closes').querySelector('.card-media img');
    expect(img?.getAttribute('src')).toBe('images/accommodations/camping-las-closes.jpg');
    expect(img?.getAttribute('alt')).toBe('');
    expect(card('Camping Las Closes').querySelector('.card-placeholder')).toBeNull();
  });
});
