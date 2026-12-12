/**
 * @file Accommodations suggested to guests. Names, addresses, links and phone numbers are the
 * same in every language, so they live here as plain data; only labels (types, travel time,
 * link texts) go through translations (see `HOME_CONTENT.accommodations`).
 */

/** Accommodation categories, in the order their groups are shown in the "by type" view. */
export const ACCOMMODATION_TYPES = ['camping', 'gite', 'guesthouse', 'hotel'] as const;

/** One accommodation category; its label is the `accommodations.types.<type>` translation. */
export type AccommodationType = (typeof ACCOMMODATION_TYPES)[number];

/** Estimated travel time to the venue, in minutes. */
export interface TravelMinutes {
  min: number;
  max: number;
}

/** A place where guests can stay. */
export interface Accommodation {
  /** Proper name, shown as-is in every language. */
  name: string;
  /** Categories (at least one); a place with several appears in each group of the "by type" view. */
  types: AccommodationType[];
  /** Official star rating (some campings and hotels). Stored only, not displayed yet. */
  stars?: number;
  /** Street address, without the town. Left out when unknown. */
  street?: string;
  /** Postcode, shown before the town. */
  postcode?: string;
  /** Town (commune). */
  town: string;
  /** Map link for the address; when left out, a Google Maps search for the address is used. */
  mapUrl?: string;
  /**
   * Photo shown on the card. For now, the image Google Maps exposes in the place link's preview
   * metadata (`og:image`); to be replaced by photos from the official websites, hosted locally.
   */
  photoUrl?: string;
  /** Website or booking page. */
  websiteUrl?: string;
  /** Phone number, formatted for display (e.g. `+33 4 68 96 52 75`). */
  phone?: string;
  /** Estimated travel time to the venue; `null` when the place is in Fuilla itself. */
  travelMinutes: TravelMinutes | null;
}

/** Every accommodation, in no particular order (use `sortByDistance` to display them). */
export const ACCOMMODATIONS: readonly Accommodation[] = [
  {
    name: 'Camping Le Rotja',
    types: ['camping'],
    stars: 3,
    street: '6 chemin de la Mouillère',
    town: 'Fuilla',
    websiteUrl: 'https://www.camping-lerotja.com',
    phone: '+33 4 68 96 52 75',
    travelMinutes: null,
  },
  {
    name: 'Mas d’en Benissac',
    types: ['gite', 'guesthouse'],
    street: 'Chemin du Mas Paulo',
    town: 'Fuilla',
    websiteUrl: 'https://masdenbenissac-gites66.eatbu.com/?lang=fr',
    phone: '+33 6 20 00 24 99',
    travelMinutes: null,
  },
  {
    name: 'Domaine de Cercet',
    types: ['gite'],
    street: '2 ancien chemin de Villefranche',
    town: 'Fuilla',
    phone: '+33 6 26 04 20 25',
    travelMinutes: null,
  },
  {
    name: 'Les Hirondelles',
    types: ['gite'],
    street: '1 cami de la Ribere Enclose',
    town: 'Fuilla',
    websiteUrl:
      'https://www.airbnb.fr/rooms/51814810?source_impression_id=p3_1796588644_P3cZTuDCM7INYiTX',
    phone: '+33 4 34 52 09 59',
    travelMinutes: null,
  },
  {
    name: 'Casa Bauxells',
    types: ['gite', 'guesthouse'],
    street: '25 route de Py',
    town: 'Sahorre',
    websiteUrl: 'https://casa-bauxells.fr/',
    phone: '+33 6 29 05 43 31',
    travelMinutes: { min: 5, max: 15 },
  },
  {
    name: 'La Châtaigneraie',
    types: ['gite', 'guesthouse'],
    street: 'Route de Vernet-les-Bains',
    town: 'Sahorre',
    websiteUrl: 'https://www.gites-lachataigneraie.com/reservations/',
    phone: '+33 4 68 05 26 19',
    travelMinutes: { min: 5, max: 15 },
  },
  {
    name: 'Camping Las Closes',
    types: ['camping'],
    stars: 3,
    street: 'Route de Fillols',
    postcode: '66820',
    town: 'Corneilla-de-Conflent',
    mapUrl: 'https://maps.app.goo.gl/GZPMK2wnKwBLLVJM9',
    photoUrl:
      'https://lh3.googleusercontent.com/grass-cs/AABkmLfvwCfgIljh-CSJRHm2c5-vaSe0xfUqHrbsiO6VJW2xmcAvDmYdK1ke3acXY6eGROZuck7xstxJqswruAvOkt7PWWVSEIx7dU8FjjTaEZ74g78k7KFNKltdBZh8bgOfotRyBzZOblzeEpM=w600-h600-p-k-no',
    websiteUrl: 'https://www.las-closes.fr',
    phone: '+33 4 68 96 52 29',
    travelMinutes: { min: 5, max: 15 },
  },
  {
    name: 'Hôtel Princess',
    types: ['hotel'],
    stars: 3,
    street: 'Rue des Lavandières',
    town: 'Vernet-les-Bains',
    websiteUrl: 'https://www.hotel-vernet-les-bains.com/reservation',
    phone: '+33 4 68 05 56 22',
    travelMinutes: { min: 10, max: 15 },
  },
  {
    name: 'Villa Delphina',
    types: ['guesthouse'],
    street: '2 rue du Docteur Massina',
    town: 'Vernet-les-Bains',
    phone: '+33 4 68 05 76 43',
    travelMinutes: { min: 10, max: 15 },
  },
  {
    name: 'Camping L’Eau Vive',
    types: ['camping'],
    street: 'Avenue Saint-Saturnin',
    town: 'Vernet-les-Bains',
    websiteUrl: 'https://www.leauvivecamping.com/fr',
    phone: '+33 6 18 92 63 48',
    travelMinutes: { min: 10, max: 15 },
  },
  {
    name: 'Camping Del Bosc',
    types: ['camping'],
    stars: 4,
    street: '72 boulevard Clemenceau',
    town: 'Vernet-les-Bains',
    websiteUrl: 'https://www.camping-del-bosc.com/',
    phone: '+33 4 68 05 54 54',
    travelMinutes: { min: 10, max: 15 },
  },
  {
    name: 'Camping Les Cerisiers',
    types: ['camping'],
    stars: 2,
    street: '4 chemin de la Peña',
    town: 'Vernet-les-Bains',
    websiteUrl: 'https://camping-lescerisiers.com/hebergements-tarifs/',
    phone: '+33 4 68 05 60 38',
    travelMinutes: { min: 10, max: 15 },
  },
  {
    name: 'L’Ancienne Poste',
    types: ['guesthouse'],
    street: '31 rue Saint-Jacques',
    town: 'Villefranche-de-Conflent',
    websiteUrl:
      'https://www.booking.com/searchresults.fr.html?ss=L%E2%80%99Ancienne+Poste+Villefranche-de-Conflent&checkin=2027-07-16&checkout=2027-07-18',
    travelMinutes: { min: 5, max: 15 },
  },
  {
    name: 'Camping Mas de Lastourg',
    types: ['camping'],
    stars: 3,
    town: 'Villefranche-de-Conflent',
    mapUrl: 'https://maps.app.goo.gl/cmL5dSVvLQ4Cnek9A',
    websiteUrl: 'https://camping-lastourg.com/hebergements/',
    phone: '+33 6 14 85 99 10',
    travelMinutes: { min: 5, max: 15 },
  },
  {
    name: 'Best Western Le Vauban',
    types: ['hotel'],
    stars: 4,
    street: 'Avenue du Festival',
    town: 'Prades',
    websiteUrl:
      'https://www.booking.com/searchresults.fr.html?ss=Best+Western+Le+Vauban+Prades&checkin=2027-07-16&checkout=2027-07-18',
    phone: '+33 4 68 05 22 66',
    travelMinutes: { min: 15, max: 20 },
  },
  {
    name: 'Maison Prades',
    types: ['guesthouse'],
    street: '51 avenue du Général-de-Gaulle',
    town: 'Prades',
    websiteUrl:
      'https://www.booking.com/searchresults.fr.html?ss=Maison+Prades+Prades&checkin=2027-07-16&checkout=2027-07-18',
    phone: '+33 4 68 05 74 27',
    travelMinutes: { min: 15, max: 20 },
  },
  {
    name: 'Villa du Parc',
    types: ['guesthouse', 'gite'],
    street: '49 route de Ria',
    town: 'Prades',
    websiteUrl:
      'https://www.booking.com/searchresults.fr.html?ss=Villa+du+Parc+Prades&checkin=2027-07-16&checkout=2027-07-18',
    phone: '+33 4 68 05 36 79',
    travelMinutes: { min: 15, max: 20 },
  },
  {
    name: 'Castell Rose',
    types: ['guesthouse', 'gite'],
    street: '2 bis chemin de la Llitera',
    town: 'Prades',
    websiteUrl:
      'https://www.booking.com/searchresults.fr.html?ss=Castell+Rose+Prades&checkin=2027-07-16&checkout=2027-07-18',
    phone: '+33 6 71 73 54 92',
    travelMinutes: { min: 15, max: 20 },
  },
  {
    name: 'Domaine de la Tannerie',
    types: ['guesthouse', 'gite'],
    street: '6 rue Saint-Martin',
    town: 'Prades',
    websiteUrl:
      'https://www.booking.com/searchresults.fr.html?ss=Domaine+de+la+Tannerie+Prades&checkin=2027-07-16&checkout=2027-07-18',
    phone: '+33 4 68 97 16 76',
    travelMinutes: { min: 15, max: 20 },
  },
];

/**
 * Returns a copy sorted from nearest to farthest: places in Fuilla first, then by minimum and
 * maximum travel time. Ties keep their original order.
 */
export function sortByDistance(accommodations: readonly Accommodation[]): Accommodation[] {
  const key = (a: Accommodation) => a.travelMinutes ?? { min: -1, max: -1 };
  return [...accommodations].sort((a, b) => key(a).min - key(b).min || key(a).max - key(b).max);
}

/** Second address line: `postcode town`, or just the town when the postcode is unknown. */
export function townLine(accommodation: Accommodation): string {
  return [accommodation.postcode, accommodation.town].filter(Boolean).join(' ');
}

/** Full one-line address (`street, postcode town`), used for the map search. */
export function fullAddress(accommodation: Accommodation): string {
  return [accommodation.street, townLine(accommodation)].filter(Boolean).join(', ');
}

/** The place's map link, or a Google Maps search for its address. */
export function mapUrl(accommodation: Accommodation): string {
  return (
    accommodation.mapUrl ??
    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(fullAddress(accommodation))}`
  );
}

/** `tel:` link for a displayed phone number (spaces removed). */
export function phoneHref(phone: string): string {
  return `tel:${phone.replace(/\s/g, '')}`;
}
