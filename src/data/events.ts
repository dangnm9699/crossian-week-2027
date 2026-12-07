export type PageId = 'home' | 'events' | 'onboarding' | 'townhall' | 'gala';

export interface EventCardItem {
  id: Exclude<PageId, 'home' | 'events'>;
  name: string;
  date: string;
  day: string;
  dow: string;
  art: 'a1' | 'a2' | 'a3';
}

export const EVENTS: EventCardItem[] = [
  {
    id: 'onboarding',
    name: 'Culture Onboarding',
    date: 'Jan 21, 2027',
    day: '21',
    dow: 'Thursday',
    art: 'a1',
  },
  {
    id: 'townhall',
    name: 'Company Town Hall Q1',
    date: 'Jan 22, 2027',
    day: '22',
    dow: 'Friday',
    art: 'a2',
  },
  {
    id: 'gala',
    name: 'Appreciation Gala',
    date: 'Jan 23, 2027',
    day: '23',
    dow: 'Saturday',
    art: 'a3',
  },
];

export const PAGE_IDS: PageId[] = [
  'home',
  'events',
  'onboarding',
  'townhall',
  'gala',
];

export const PAGE_TITLES: Record<PageId, string> = {
  home: 'Home',
  events: 'Upcoming Events',
  onboarding: 'Culture Onboarding Jan 21',
  townhall: 'Town Hall Q1 Jan 22',
  gala: 'Employee Appreciation Gala',
};
