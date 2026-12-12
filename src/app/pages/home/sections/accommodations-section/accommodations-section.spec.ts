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

  /** The rendered card for an accommodation name. */
  const card = (name: string) =>
    [...element.querySelectorAll('.card')].find(
      (c) => c.querySelector('.card-title')?.textContent?.trim() === name,
    )!;

  it('links Google Maps, phone and website, and hides missing phone or website', () => {
    const rotja = card('Camping Le Rotja');
    const hrefs = [...rotja.querySelectorAll('a')].map((a) => a.getAttribute('href'));
    expect(hrefs).toEqual([
      'https://www.google.com/maps/search/?api=1&query=6%20chemin%20de%20la%20Mouill%C3%A8re%2C%20Fuilla',
      'tel:+33468965275',
      'https://www.camping-lerotja.com',
    ]);
    expect(rotja.querySelector('.card-map-link')?.textContent?.trim()).toBe(
      HOME_CONTENT.accommodations.mapLink,
    );
    expect(rotja.querySelector('.card-travel-time')?.textContent?.trim()).toBe(
      HOME_CONTENT.accommodations.travelTime.inFuilla,
    );

    expect(card('Domaine de Cercet').querySelectorAll('a').length).toBe(2);
    expect(card('L’Ancienne Poste').querySelector('a[href^="tel:"]')).toBeNull();
    expect(card('Camping Mas de Lastourg').querySelector('a')?.getAttribute('href')).toBe(
      'https://maps.app.goo.gl/cmL5dSVvLQ4Cnek9A',
    );
  });

  it('shows the street and the postcode + town on separate lines', () => {
    const lines = [...card('Camping Las Closes').querySelectorAll('.card-address span')];
    expect(lines.map((l) => l.textContent?.trim())).toEqual([
      'Route de Fillols',
      '66820 Corneilla-de-Conflent',
    ]);
  });

  it('shows the photo as a decorative image, or a placeholder when there is none', () => {
    const img = card('Camping Las Closes').querySelector('.card-media img');
    expect(img?.getAttribute('src')).toBe(
      ACCOMMODATIONS.find((a) => a.name === 'Camping Las Closes')?.photoUrl,
    );
    expect(img?.getAttribute('alt')).toBe('');

    const rotja = card('Camping Le Rotja');
    expect(rotja.querySelector('.card-media img')).toBeNull();
    expect(rotja.querySelector('.card-placeholder')?.getAttribute('aria-hidden')).toBe('true');
  });
});
