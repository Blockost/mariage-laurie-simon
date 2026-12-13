import { ACCOMMODATIONS, Accommodation, mapUrl, phoneHref, sortByDistance } from './accommodations';

/** Builds a minimal accommodation for tests. */
function place(overrides: Partial<Accommodation>): Accommodation {
  return {
    name: 'Test',
    types: ['hotel'],
    address: '66500 Prades',
    travelMinutes: 10,
    ...overrides,
  };
}

describe('accommodations', () => {
  it('gives every accommodation at least one type and a unique name', () => {
    expect(ACCOMMODATIONS.filter((a) => a.types.length === 0)).toEqual([]);
    expect(new Set(ACCOMMODATIONS.map((a) => a.name)).size).toBe(ACCOMMODATIONS.length);
  });

  describe('sortByDistance', () => {
    it('sorts by travel time, keeping ties stable', () => {
      const far = place({ name: 'far', travelMinutes: 15 });
      const near = place({ name: 'near', travelMinutes: 5 });
      const mid = place({ name: 'mid', travelMinutes: 10 });
      const nearToo = place({ name: 'nearToo', travelMinutes: 5 });
      const closest = place({ name: 'closest', travelMinutes: 3 });

      const sorted = sortByDistance([far, near, mid, nearToo, closest]).map((a) => a.name);

      expect(sorted).toEqual(['closest', 'near', 'nearToo', 'mid', 'far']);
    });

    it('does not mutate its input', () => {
      const input = [
        place({ name: 'far', travelMinutes: 15 }),
        place({ name: 'near', travelMinutes: 5 }),
      ];
      sortByDistance(input);
      expect(input.map((a) => a.name)).toEqual(['far', 'near']);
    });
  });

  it('uses the explicit map link, or else a Google Maps search for the address', () => {
    expect(mapUrl(place({ mapUrl: 'https://maps.example/pin' }))).toBe('https://maps.example/pin');
    expect(mapUrl(place({ address: '6 rue X, 66500 Prades' }))).toBe(
      'https://www.google.com/maps/search/?api=1&query=6%20rue%20X%2C%2066500%20Prades',
    );
  });

  it('strips spaces from phone links', () => {
    expect(phoneHref('+33 4 68 96 52 75')).toBe('tel:+33468965275');
  });
});
