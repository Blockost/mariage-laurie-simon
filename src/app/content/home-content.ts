import { AccordionItem } from '../shared/accordion/accordion';

export interface ScheduleItem {
  name: string;
  time: string;
  description: string;
}

export interface AccommodationOption {
  name: string;
  category: string;
  description: string;
}

export interface HomeContent {
  nav: {
    home: string;
    openMenu: string;
    siteNavigation: string;
    closeMenu: string;
    switchLanguage: string;
    availableLanguages: string;
  };
  hero: {
    eyebrow: string;
    photoAlt: string;
  };
  couple: {
    names: string;
    initials: string;
    weddingDate: string;
  };
  location: {
    eyebrow: string;
    title: string;
    venueName: string;
    address: string;
    description: string;
    mapUrl: string;
    directionsLabel: string;
  };
  eventDetails: {
    eyebrow: string;
    title: string;
    date: string;
    schedule: ScheduleItem[];
  };
  accommodations: {
    eyebrow: string;
    title: string;
    description: string;
    options: AccommodationOption[];
  };
  dressCode: {
    eyebrow: string;
    title: string;
    description: string;
    doList: string[];
    avoidList: string[];
    wearTitle: string;
    avoidTitle: string;
  };
  gift: {
    eyebrow: string;
    title: string;
    description: string;
    registryNote: string;
  };
  faq: {
    eyebrow: string;
    title: string;
    items: AccordionItem[];
  };
}

/**
 * Translation keys for the home page. Each field maps to an entry in
 * `public/i18n/{lang}.json`, keyed by its path in this object (e.g. `couple.names`
 * here maps to the `couple.names` key in the JSON files). Components read these
 * keys and render them through the `translate` pipe.
 */
export const HOME_CONTENT: HomeContent = {
  nav: {
    home: 'nav.home',
    openMenu: 'nav.openMenu',
    siteNavigation: 'nav.siteNavigation',
    closeMenu: 'nav.closeMenu',
    switchLanguage: 'nav.switchLanguage',
    availableLanguages: 'nav.availableLanguages',
  },
  hero: {
    eyebrow: 'hero.eyebrow',
    photoAlt: 'hero.photoAlt',
  },
  couple: {
    names: 'couple.names',
    initials: 'couple.initials',
    weddingDate: 'couple.weddingDate',
  },
  location: {
    eyebrow: 'location.eyebrow',
    title: 'location.title',
    venueName: 'location.venueName',
    address: 'location.address',
    description: 'location.description',
    mapUrl: 'location.mapUrl',
    directionsLabel: 'location.directionsLabel',
  },
  eventDetails: {
    eyebrow: 'eventDetails.eyebrow',
    title: 'eventDetails.title',
    date: 'eventDetails.date',
    schedule: [
      {
        name: 'eventDetails.schedule.ceremony.name',
        time: 'eventDetails.schedule.ceremony.time',
        description: 'eventDetails.schedule.ceremony.description',
      },
      {
        name: 'eventDetails.schedule.cocktailHour.name',
        time: 'eventDetails.schedule.cocktailHour.time',
        description: 'eventDetails.schedule.cocktailHour.description',
      },
      {
        name: 'eventDetails.schedule.receptionDinner.name',
        time: 'eventDetails.schedule.receptionDinner.time',
        description: 'eventDetails.schedule.receptionDinner.description',
      },
      {
        name: 'eventDetails.schedule.party.name',
        time: 'eventDetails.schedule.party.time',
        description: 'eventDetails.schedule.party.description',
      },
    ],
  },
  accommodations: {
    eyebrow: 'accommodations.eyebrow',
    title: 'accommodations.title',
    description: 'accommodations.description',
    options: [
      {
        name: 'accommodations.options.hotel.name',
        category: 'accommodations.options.hotel.category',
        description: 'accommodations.options.hotel.description',
      },
      {
        name: 'accommodations.options.guesthouse.name',
        category: 'accommodations.options.guesthouse.category',
        description: 'accommodations.options.guesthouse.description',
      },
      {
        name: 'accommodations.options.camping.name',
        category: 'accommodations.options.camping.category',
        description: 'accommodations.options.camping.description',
      },
    ],
  },
  dressCode: {
    eyebrow: 'dressCode.eyebrow',
    title: 'dressCode.title',
    description: 'dressCode.description',
    doList: ['dressCode.doList.0', 'dressCode.doList.1', 'dressCode.doList.2'],
    avoidList: ['dressCode.avoidList.0', 'dressCode.avoidList.1'],
    wearTitle: 'dressCode.wearTitle',
    avoidTitle: 'dressCode.avoidTitle',
  },
  gift: {
    eyebrow: 'gift.eyebrow',
    title: 'gift.title',
    description: 'gift.description',
    registryNote: 'gift.registryNote',
  },
  faq: {
    eyebrow: 'faq.eyebrow',
    title: 'faq.title',
    items: [
      { title: 'faq.items.plusOne.title', content: 'faq.items.plusOne.content' },
      { title: 'faq.items.children.title', content: 'faq.items.children.content' },
      { title: 'faq.items.rsvp.title', content: 'faq.items.rsvp.content' },
      {
        title: 'faq.items.dietaryRestrictions.title',
        content: 'faq.items.dietaryRestrictions.content',
      },
      { title: 'faq.items.parking.title', content: 'faq.items.parking.content' },
      { title: 'faq.items.photos.title', content: 'faq.items.photos.content' },
    ],
  },
};
