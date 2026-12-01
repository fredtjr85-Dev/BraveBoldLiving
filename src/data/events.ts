import { EventItem } from '../types';

export const INITIAL_EVENTS: EventItem[] = [
  {
    id: 'event-1',
    title: 'Faith Over Flare™: Monthly Virtual Autoimmune Support Circle',
    date: '2026-09-12',
    time: '7:00 PM - 8:30 PM EST',
    location: 'Virtual via Zoom (Global)',
    isVirtual: true,
    speaker: 'Chrislene Terilus',
    category: 'Foundation Support',
    attendeesCount: 0,
    description: 'A community gathering focused on navigating the gut-brain axis, managing chronic fatigue, and drawing upon spiritual resilience when flare-ups arise.'
  },
  {
    id: 'event-2',
    title: 'Brave Boxes™ Community Assembly & Packing Day',
    date: '2026-10-03',
    time: '10:00 AM - 2:00 PM EST',
    location: 'Community location to be announced',
    isVirtual: false,
    speaker: 'Brave Bold Foundation Team',
    category: 'Volunteer Outreach',
    attendeesCount: 0,
    description: 'A community packing concept focused on assembling care packages with journals, comfort items, prayer cards, and wellness kits.'
  },
  {
    id: 'event-3',
    title: 'The Modern Woman’s Poise & Leadership Masterclass',
    date: '2026-10-24',
    time: '11:00 AM - 1:30 PM EST',
    location: 'Location to be announced & Live Stream',
    isVirtual: false,
    speaker: 'Chrislene Terilus',
    category: 'Etiquette & Coaching',
    attendeesCount: 0,
    description: 'An immersive in-person masterclass on executive presence, dining diplomacy, and balancing faith, family, and ambitious entrepreneurial dreams with grace and boldness.'
  }
];
