/**
 * @file Accommodations suggested to guests. Names, addresses, links and phone numbers are the
 * same in every language, so they live here as plain data; only labels (types, travel time,
 * link texts) go through translations (see `HOME_CONTENT.accommodations`).
 */

/** Accommodation categories, in the order their groups are shown in the "by type" view. */
export const ACCOMMODATION_TYPES = ['camping', 'gite', 'guesthouse', 'hotel'] as const;

/** One accommodation category; its label is the `accommodations.types.<type>` translation. */
export type AccommodationType = (typeof ACCOMMODATION_TYPES)[number];

/** A place where guests can stay. */
export interface Accommodation {
  /** Proper name, shown as-is in every language. */
  name: string;
  /** Categories (at least one); a place with several appears in each group of the "by type" view. */
  types: AccommodationType[];
  /** Official star rating (some campings and hotels). Stored only, not displayed yet. */
  stars?: number;
  /** One-line postal address: `street, postcode town` (street left out when unknown). */
  address: string;
  /** Map link for the address; when left out, a Google Maps search for the address is used. */
  mapUrl?: string;
  /**
   * Photo shown on the card: relative path under `public/` (`images/accommodations/<slug>.jpg`),
   * the main photo of the place's Google Maps listing, 800×600.
   */
  photoUrl?: string;
  /** Website or booking page. */
  websiteUrl?: string;
  /** Phone number, formatted for display (e.g. `+33 4 68 96 52 75`). */
  phone?: string;
  /**
   * Driving time to the venue, in minutes (Google Maps estimate): exact under 5 minutes, otherwise
   * rounded to the nearest multiple of 5.
   */
  travelMinutes: number;
}

/** Every accommodation, in no particular order (use `sortByDistance` to display them). */
export const ACCOMMODATIONS: readonly Accommodation[] = [
  {
    name: 'Camping Le Rotja',
    types: ['camping'],
    stars: 3,
    address: '6 chemin de la Mouillère, 66820 Fuilla',
    websiteUrl: 'https://www.camping-lerotja.com',
    mapUrl: 'https://maps.app.goo.gl/PXuRKvNE774s3Lou8',
    photoUrl: 'images/accommodations/camping-le-rotja.jpg',
    phone: '+33 4 68 96 52 75',
    travelMinutes: 3,
  },
  {
    name: 'Mas d’en Benissac',
    types: ['gite', 'guesthouse'],
    address: 'Chemin du Mas Paulo, 66820 Fuilla',
    websiteUrl: 'https://masdenbenissac-gites66.eatbu.com/?lang=fr',
    mapUrl: 'https://maps.app.goo.gl/s1k1dgn5GFKUFKBMA',
    photoUrl: 'images/accommodations/mas-d-en-benissac.jpg',
    phone: '+33 6 20 00 24 99',
    travelMinutes: 5,
  },
  {
    name: 'Domaine de Cercet',
    types: ['gite'],
    address: '2 ancien chemin de Villefranche, 66820 Fuilla',
    mapUrl: 'https://maps.app.goo.gl/PFvkEHVpdVs3LQHu8',
    photoUrl: 'images/accommodations/domaine-de-cercet.jpg',
    phone: '+33 6 26 04 20 25',
    travelMinutes: 4,
  },
  {
    name: 'Les Hirondelles',
    types: ['gite'],
    address: '1 cami de la Ribère Enclose, 66820 Fuilla',
    websiteUrl:
      'https://www.airbnb.fr/rooms/51814810?source_impression_id=p3_1796588644_P3cZTuDCM7INYiTX',
    mapUrl: 'https://maps.app.goo.gl/Hi3xdnHGegFgvjmg6',
    photoUrl: 'images/accommodations/les-hirondelles.jpg',
    phone: '+33 6 35 14 97 71',
    travelMinutes: 4,
  },
  {
    name: 'Casa Bauxells',
    types: ['gite', 'guesthouse'],
    address: '25 route de Py, 66360 Sahorre',
    websiteUrl: 'https://casa-bauxells.fr/',
    mapUrl: 'https://maps.app.goo.gl/orRpXqw2BxkKMGTY7',
    photoUrl: 'images/accommodations/casa-bauxells.jpg',
    phone: '+33 6 29 05 43 31',
    travelMinutes: 10,
  },
  {
    name: 'La Châtaigneraie',
    types: ['gite', 'guesthouse'],
    address: 'Route de Vernet-les-Bains, 66360 Sahorre',
    websiteUrl: 'https://www.gites-lachataigneraie.com/reservations/',
    mapUrl: 'https://maps.app.goo.gl/9D2vZiYkFcwQJKfB7',
    photoUrl: 'images/accommodations/la-chataigneraie.jpg',
    phone: '+33 4 68 05 26 19',
    travelMinutes: 10,
  },
  {
    name: 'Camping Las Closes',
    types: ['camping'],
    stars: 3,
    address: 'Route de Fillols, 66820 Corneilla-de-Conflent',
    mapUrl: 'https://maps.app.goo.gl/GZPMK2wnKwBLLVJM9',
    photoUrl: 'images/accommodations/camping-las-closes.jpg',
    websiteUrl: 'https://www.las-closes.fr',
    phone: '+33 6 81 85 14 46',
    travelMinutes: 10,
  },
  {
    name: 'Hôtel Princess',
    types: ['hotel'],
    stars: 3,
    address: 'Rue des Lavandières, 66820 Vernet-les-Bains',
    websiteUrl: 'https://www.hotel-vernet-les-bains.com/reservation',
    mapUrl: 'https://maps.app.goo.gl/s6fR5wW9KeR5SFRMA',
    photoUrl: 'images/accommodations/hotel-princess.jpg',
    phone: '+33 4 68 05 56 22',
    travelMinutes: 15,
  },
  {
    name: 'Villa Delphina',
    types: ['guesthouse'],
    address: '2 rue du Docteur Massina, 66820 Vernet-les-Bains',
    websiteUrl: 'https://villa-delphina.fr/',
    mapUrl: 'https://maps.app.goo.gl/PwJVPTfC8Lkf7MhH6',
    photoUrl: 'images/accommodations/villa-delphina.jpg',
    phone: '+33 4 68 05 76 43',
    travelMinutes: 15,
  },
  {
    name: 'Camping L’Eau Vive',
    types: ['camping'],
    stars: 3,
    address: 'Avenue Saint-Saturnin, 66820 Vernet-les-Bains',
    websiteUrl: 'https://leauvive-camping.com/',
    mapUrl: 'https://maps.app.goo.gl/ZVHXjrz6P5vmsM15A',
    photoUrl: 'images/accommodations/camping-l-eau-vive.jpg',
    phone: '+33 6 18 92 63 48',
    travelMinutes: 15,
  },
  {
    name: 'Camping Del Bosc',
    types: ['camping'],
    stars: 4,
    address: '72 boulevard Clemenceau, 66820 Vernet-les-Bains',
    websiteUrl: 'https://www.camping-del-bosc.com/',
    mapUrl: 'https://maps.app.goo.gl/VAFR6TrVuQxKcKLg8',
    photoUrl: 'images/accommodations/camping-del-bosc.jpg',
    phone: '+33 4 68 05 54 54',
    travelMinutes: 10,
  },
  {
    name: 'Camping Les Cerisiers',
    types: ['camping'],
    stars: 2,
    address: '4 chemin de la Peña, 66820 Vernet-les-Bains',
    websiteUrl: 'https://camping-lescerisiers.com/hebergements-tarifs/',
    mapUrl: 'https://maps.app.goo.gl/EJSES4TJoodQRocE8',
    photoUrl: 'images/accommodations/camping-les-cerisiers.jpg',
    phone: '+33 4 68 05 60 38',
    travelMinutes: 15,
  },
  {
    name: 'Nature et vallon',
    types: ['gite'],
    address: '3 rue des Jardins Miniers, 66360 Sahorre',
    mapUrl: 'https://maps.app.goo.gl/GHEwYZXXpBtvxEdo8',
    photoUrl: 'images/accommodations/nature-et-vallon.jpg',
    travelMinutes: 10,
  },
  {
    name: 'Camping Mas de Lastourg',
    types: ['camping'],
    stars: 3,
    address: 'RD66, 66500 Villefranche-de-Conflent',
    mapUrl: 'https://maps.app.goo.gl/cmL5dSVvLQ4Cnek9A',
    photoUrl: 'images/accommodations/camping-mas-de-lastourg.jpg',
    websiteUrl: 'https://camping-lastourg.com/hebergements/',
    phone: '+33 6 14 85 99 10',
    travelMinutes: 5,
  },
  {
    name: 'Best Western Le Vauban',
    types: ['hotel'],
    stars: 4,
    address: 'Avenue du Festival, La Rocade, 66500 Prades',
    websiteUrl:
      'https://www.booking.com/searchresults.fr.html?ss=Best+Western+Le+Vauban+Prades&checkin=2027-07-16&checkout=2027-07-18',
    mapUrl: 'https://maps.app.goo.gl/oKuQ4GN7hXYcqxZi9',
    photoUrl: 'images/accommodations/best-western-le-vauban.jpg',
    phone: '+33 4 68 05 22 66',
    travelMinutes: 15,
  },
  {
    name: 'Maison Prades',
    types: ['guesthouse'],
    address: '51 avenue du Général-de-Gaulle, 66500 Prades',
    websiteUrl:
      'https://www.booking.com/searchresults.fr.html?ss=Maison+Prades+Prades&checkin=2027-07-16&checkout=2027-07-18',
    mapUrl: 'https://maps.app.goo.gl/V8evi4oTKy3VpyFc6',
    photoUrl: 'images/accommodations/maison-prades.jpg',
    phone: '+33 4 68 05 74 27',
    travelMinutes: 15,
  },
  {
    name: 'Villa du Parc',
    types: ['guesthouse', 'gite'],
    address: '49 route de Ria, 66500 Prades',
    websiteUrl: 'https://www.villa-du-parc.com/',
    mapUrl: 'https://maps.app.goo.gl/o2rx67fjDCjm5ygp6',
    photoUrl: 'images/accommodations/villa-du-parc.jpg',
    phone: '+33 4 68 05 36 79',
    travelMinutes: 15,
  },
  {
    name: 'Castell Rose',
    types: ['guesthouse', 'gite'],
    address: '2 bis chemin de la Llitera, 66500 Prades',
    websiteUrl: 'https://www.castellrose-prades.com/',
    mapUrl: 'https://maps.app.goo.gl/pLcL4KTAwavF6vsQ7',
    photoUrl: 'images/accommodations/castell-rose.jpg',
    phone: '+33 6 71 73 54 92',
    travelMinutes: 15,
  },
  {
    name: 'Domaine de la Tannerie',
    types: ['guesthouse', 'gite'],
    address: '6 rue Saint-Martin, 66500 Prades',
    websiteUrl: 'https://domainedelatannerie.com/',
    mapUrl: 'https://maps.app.goo.gl/FneCjyunByGFYArm6',
    photoUrl: 'images/accommodations/domaine-de-la-tannerie.jpg',
    phone: '+33 4 68 97 16 76',
    travelMinutes: 15,
  },
];

/** Returns a copy sorted from nearest to farthest by travel time. Ties keep their original order. */
export function sortByDistance(accommodations: readonly Accommodation[]): Accommodation[] {
  return [...accommodations].sort((a, b) => a.travelMinutes - b.travelMinutes);
}

/** The place's map link, or a Google Maps search for its address. */
export function mapUrl(accommodation: Accommodation): string {
  return (
    accommodation.mapUrl ??
    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(accommodation.address)}`
  );
}

/** `tel:` link for a displayed phone number (spaces removed). */
export function phoneHref(phone: string): string {
  return `tel:${phone.replace(/\s/g, '')}`;
}
