import {
  ACCOMMODATIONS,
  Accommodation,
  fullAddress,
  mapUrl,
  phoneHref,
  sortByDistance,
  townLine,
} from './accommodations';

/** Builds a minimal accommodation for tests. */
function place(overrides: Partial<Accommodation>): Accommodation {
  return { name: 'Test', types: ['hotel'], town: 'Prades', travelMinutes: null, ...overrides };
}

describe('accommodations', () => {
  it('gives every accommodation at least one type and a unique name', () => {
    expect(ACCOMMODATIONS.filter((a) => a.types.length === 0)).toEqual([]);
    expect(new Set(ACCOMMODATIONS.map((a) => a.name)).size).toBe(ACCOMMODATIONS.length);
  });

  describe('sortByDistance', () => {
    it('puts places in Fuilla first, then sorts by min then max minutes, keeping ties stable', () => {
      const far = place({ name: 'far', travelMinutes: { min: 15, max: 20 } });
      const near = place({ name: 'near', travelMinutes: { min: 5, max: 15 } });
      const mid = place({ name: 'mid', travelMinutes: { min: 10, max: 15 } });
      const nearToo = place({ name: 'nearToo', travelMinutes: { min: 5, max: 15 } });
      const inTown = place({ name: 'inTown' });

      const sorted = sortByDistance([far, near, mid, nearToo, inTown]).map((a) => a.name);

      expect(sorted).toEqual(['inTown', 'near', 'nearToo', 'mid', 'far']);
    });

    it('does not mutate its input', () => {
      const input = [place({ travelMinutes: { min: 5, max: 15 } }), place({})];
      sortByDistance(input);
      expect(input[0].travelMinutes).not.toBeNull();
    });
  });

  it('builds the town line with or without a postcode', () => {
    expect(townLine(place({ postcode: '66500' }))).toBe('66500 Prades');
    expect(townLine(place({}))).toBe('Prades');
  });

  it('builds the full address with or without a street', () => {
    expect(fullAddress(place({ street: '6 rue X', postcode: '66500' }))).toBe(
      '6 rue X, 66500 Prades',
    );
    expect(fullAddress(place({}))).toBe('Prades');
  });

  it('uses the explicit map link, or else a Google Maps search for the address', () => {
    expect(mapUrl(place({ mapUrl: 'https://maps.example/pin' }))).toBe('https://maps.example/pin');
    expect(mapUrl(place({ street: '6 rue X' }))).toBe(
      'https://www.google.com/maps/search/?api=1&query=6%20rue%20X%2C%20Prades',
    );
  });

  it('strips spaces from phone links', () => {
    expect(phoneHref('+33 4 68 96 52 75')).toBe('tel:+33468965275');
  });
});
