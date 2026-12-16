import { AccordionItem } from '../shared/accordion/accordion';
import { AccommodationType } from './accommodations';

export interface ScheduleItem {
  name: string;
  time: string;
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
  couple: {
    names: string;
    initials: string;
    weddingDate: string;
  };
  ourStory: {
    title: string;
    photoAlt: string;
    paragraphs: string[];
  };
  location: {
    title: string;
    venueName: string;
    address: string;
    description: string;
    mapUrl: string;
    directionsLabel: string;
  };
  eventDetails: {
    title: string;
    date: string;
    schedule: ScheduleItem[];
  };
  accommodations: {
    title: string;
    description: string;
    types: Record<AccommodationType, string>;
    travelTime: string;
    view: {
      label: string;
      byDistance: string;
      byType: string;
    };
    websiteLink: string;
    websiteLinkLabel: string;
    mapLink: string;
    mapLinkLabel: string;
  };
  dressCode: {
    title: string;
    description: string;
    doList: string[];
    avoidList: string[];
    wearTitle: string;
    avoidTitle: string;
  };
  faq: {
    title: string;
    items: AccordionItem[];
  };
  comingSoon: {
    message: string;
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
  couple: {
    names: 'couple.names',
    initials: 'couple.initials',
    weddingDate: 'couple.weddingDate',
  },
  ourStory: {
    title: 'ourStory.title',
    photoAlt: 'ourStory.photoAlt',
    paragraphs: ['ourStory.paragraphs.0', 'ourStory.paragraphs.1', 'ourStory.paragraphs.2'],
  },
  location: {
    title: 'location.title',
    venueName: 'location.venueName',
    address: 'location.address',
    description: 'location.description',
    mapUrl: 'location.mapUrl',
    directionsLabel: 'location.directionsLabel',
  },
  eventDetails: {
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
    title: 'accommodations.title',
    description: 'accommodations.description',
    types: {
      camping: 'accommodations.types.camping',
      gite: 'accommodations.types.gite',
      guesthouse: 'accommodations.types.guesthouse',
      hotel: 'accommodations.types.hotel',
    },
    travelTime: 'accommodations.travelTime',
    view: {
      label: 'accommodations.view.label',
      byDistance: 'accommodations.view.byDistance',
      byType: 'accommodations.view.byType',
    },
    websiteLink: 'accommodations.websiteLink',
    websiteLinkLabel: 'accommodations.websiteLinkLabel',
    mapLink: 'accommodations.mapLink',
    mapLinkLabel: 'accommodations.mapLinkLabel',
  },
  dressCode: {
    title: 'dressCode.title',
    description: 'dressCode.description',
    doList: ['dressCode.doList.0', 'dressCode.doList.1', 'dressCode.doList.2'],
    avoidList: ['dressCode.avoidList.0', 'dressCode.avoidList.1'],
    wearTitle: 'dressCode.wearTitle',
    avoidTitle: 'dressCode.avoidTitle',
  },
  faq: {
    title: 'faq.title',
    items: [
      {
        title: 'faq.items.weddingGift.title',
        content: ['faq.items.weddingGift.content.0', 'faq.items.weddingGift.content.1'],
      },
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
  comingSoon: {
    message: 'comingSoon.message',
  },
};
