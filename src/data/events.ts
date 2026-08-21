import { EventItem } from '../types';

export const INITIAL_EVENTS: EventItem[] = [
  {
    id: 'event-1',
    title: 'Faith Over Flare™: Monthly Virtual Autoimmune Support Circle',
    date: '2026-09-12',
    time: '7:00 PM - 8:30 PM EST',
    location: 'Virtual via Zoom (Global)',
    isVirtual: true,
    speaker: 'Chrislene Terilus & Dr. Maya Lin, Integrative GI Specialist',
    category: 'Foundation Support',
    attendeesCount: 142,
    description: 'Join our monthly online gathering as we discuss navigating the gut-brain axis, managing chronic fatigue, and drawing upon spiritual resilience when flare-ups arise. Includes open Q&A and breakout circles.'
  },
  {
    id: 'event-2',
    title: 'Brave Boxes™ Community Assembly & Packing Day',
    date: '2026-10-03',
    time: '10:00 AM - 2:00 PM EST',
    location: 'Brave Bold Community Center & Partner Church, New York, NY',
    isVirtual: false,
    speaker: 'Brave Bold Foundation Volunteer Team',
    category: 'Volunteer Outreach',
    attendeesCount: 65,
    description: 'Help us assemble and pack over 250+ custom care packages filled with journals, comfort throws, prayer cards, and wellness kits destined for pediatric & adult oncology and GI wards.'
  },
  {
    id: 'event-3',
    title: 'The Modern Woman’s Poise & Leadership Masterclass',
    date: '2026-10-24',
    time: '11:00 AM - 1:30 PM EST',
    location: 'The Manhattan Penthouse Suite & Live Stream',
    isVirtual: false,
    speaker: 'Chrislene Terilus',
    category: 'Etiquette & Coaching',
    attendeesCount: 88,
    description: 'An immersive in-person masterclass on executive presence, dining diplomacy, and balancing faith, family, and ambitious entrepreneurial dreams with grace and boldness.'
  }
];
