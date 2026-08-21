import { ServiceItem } from '../types';

export const INITIAL_SERVICES: ServiceItem[] = [
  {
    id: 'event-planning',
    title: 'Event Planning & Coordinating',
    subTitle: 'Private & Corporate Event Planning by Terilco Events and Design',
    provider: 'Terilco Events & Design',
    duration: '30 min initial consultation',
    priceText: 'Custom Quote / Packages Available',
    category: 'Events & Experiences',
    image: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=800&q=80',
    description: 'From luxury galas and corporate retreats to intimate weddings, milestones, and non-profit fundraisers. We handle seamless end-to-end logistics, bespoke aesthetic design, vendor coordination, and day-of management with flawless attention to detail.',
    features: [
      'Comprehensive concept design, mood boards & floorplans',
      'Vendor negotiation, contract vetting & timeline management',
      'Full day-of coordination with dedicated event crew',
      'Corporate, non-profit, gala & private celebratory experiences'
    ]
  },
  {
    id: 'etiquette-coaching',
    title: 'Modern Etiquette Coaching',
    subTitle: 'Modern Etiquette for Bold, Beautiful Living & Professional Poise',
    provider: 'Chrislene Terilus',
    duration: '60 min session / 4-Week Cohort',
    priceText: 'Course & 1-on-1 Sessions',
    category: 'Coaching & Empowerment',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80',
    description: 'Master the timeless art of poise, dining etiquette, executive presence, digital communication diplomacy, and social confidence tailored for modern leaders, young women, and entrepreneurs.',
    features: [
      'Dining & formal event protocol mastery',
      'Executive presence, body language & speech confidence',
      'Social networking & modern digital diplomacy',
      'Customized curriculum for teens, women, and corporate teams'
    ]
  },
  {
    id: 'bls-cpr-training',
    title: 'CPR / BLS & Bloodborne Pathogens Certification',
    subTitle: 'Certified Life-Saving Instruction for Healthcare Providers, Caregivers & Community',
    provider: 'Chrislene Terilus (Certified Instructor)',
    duration: '2.5 to 4 Hours',
    priceText: 'Certified AHA / ARC Curriculum',
    category: 'Health & Certifications',
    image: 'https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&w=800&q=80',
    description: 'Comprehensive, certified Basic Life Support (BLS), CPR, AED, and Bloodborne Pathogens training for healthcare professionals, childcare staff, corporate offices, and families.',
    features: [
      'Official 2-year certification issued upon completion',
      'Hands-on adult, child, and infant CPR / AED training',
      'Choking relief & emergency response protocols',
      'Group on-site workplace sessions available'
    ]
  },
  {
    id: 'mine2yours-concierge',
    title: 'Mine2Yours Concierge & Care Support',
    subTitle: 'Compassionate care for elderly, perinatal, and postpartum families',
    provider: 'Mine2Yours Care Brand',
    duration: 'Tailored Care Plans',
    priceText: 'Inquire for Custom Care Schedule',
    category: 'Concierge & Family Care',
    image: 'https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?auto=format&fit=crop&w=800&q=80',
    description: 'Compassionate, family-centered concierge assistance. Providing essential non-medical support for postpartum mothers, elderly loved ones, and individuals recovering from medical procedures.',
    features: [
      'Postpartum & newborn support assistance',
      'Elderly companion care, appointment escort & errand assistance',
      'Nourishing meal prep & home organization during medical recovery',
      'Treated like family with utmost dignity, warmth, and respect'
    ]
  }
];
