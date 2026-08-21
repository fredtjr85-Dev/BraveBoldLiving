import { AutoimmuneCondition, AssistanceResource, FoundationProgram } from '../types';

export const FOUNDATION_PROGRAMS: FoundationProgram[] = [
  {
    id: 'brave-boxes',
    name: 'Brave Boxes™',
    tagline: 'Personalized care packages delivering tangible hope to warriors in treatment.',
    description: 'Care packages thoughtfully designed to encourage individuals facing autoimmune flare-ups, hospital stays, surgery, or difficult health transitions.',
    iconName: 'Package',
    features: [
      'Inspirational Guided Journals & Devotionals',
      'Comfort items: plush blankets, thermal mugs & organic teas',
      'Handwritten encouragement & prayer cards',
      'Pharmacy / grocery support gift cards (when funded)',
      'Flare-up management guides & wellness tools'
    ],
    impactStat: 'Over 1,200+ Brave Boxes delivered to hospitals and homes across the country.',
    image: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'faith-over-flare',
    name: 'Faith Over Flare™',
    tagline: 'Compassionate support groups & spiritual sanctuary for autoimmune warriors.',
    description: 'Monthly virtual and local gatherings providing honest conversation, holistic wellness education, and spiritual strengthening for those living with chronic illness.',
    iconName: 'HeartHandshake',
    features: [
      'Monthly Zoom support circles with guest specialists',
      'Weekly prayer and breathing reset sessions',
      'Peer-to-peer warrior mentorship pairings',
      'Mental health and grief processing workshops'
    ],
    impactStat: 'Active community of 3,500+ chronic illness warriors connecting regularly.',
    image: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'brave-steps-forward',
    name: 'Brave Steps Forward™',
    tagline: 'Financial navigation, medication copay assistance, and emergency relief.',
    description: 'Connecting low-income families and individuals battling high medical deductibles with vetted grant funds, copay cards, and emergency relief assistance.',
    iconName: 'ShieldCheck',
    features: [
      '1-on-1 grant application assistance',
      'Direct directory of copay cards and non-profit assistance funds',
      'Emergency medical travel stipends (subject to fund availability)',
      'Insurance appeals & patient rights advocacy'
    ],
    impactStat: 'Helped families unlock over $150,000+ in medication copay & diagnostic relief.',
    image: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'still-standing-stories',
    name: 'Still Standing Stories™',
    tagline: 'Amplifying the voices of courage and breaking the stigma of invisible illness.',
    description: 'A multimedia storytelling project and podcast celebrating resilience, chronicling real patient journeys, and educating healthcare providers on patient-centered empathy.',
    iconName: 'Sparkles',
    features: [
      'Warrior spotlights on podcast & blog',
      'Annual Brave Bold Living Gala & Awards',
      'Educational workshops for churches and workplaces',
      'Published survivor anthology series'
    ],
    impactStat: 'Over 250,000+ views and listens spreading awareness of invisible illnesses.',
    image: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=800&q=80'
  }
];

export const AUTOIMMUNE_CONDITIONS: AutoimmuneCondition[] = [
  {
    id: 'crohns',
    name: "Crohn's Disease",
    acronym: 'IBD',
    summary: 'A chronic inflammatory bowel disease (IBD) that causes inflammation of the digestive tract, leading to abdominal pain, severe diarrhea, fatigue, weight loss, and malnutrition.',
    symptoms: [
      'Persistent abdominal cramps and pain',
      'Frequent or urgent bowel movements & diarrhea',
      'Unintended weight loss and chronic fatigue',
      'Nutritional deficiencies (Iron, B12, Vitamin D)',
      'Joint inflammation, skin lesions, and eye inflammation'
    ],
    keyFacts: [
      'Affects over 3 million Americans alongside Ulcerative Colitis.',
      'Inflammation can occur anywhere from the mouth to the anus in patchy distributions.',
      'Requires personalized treatment: Biologics, JAK inhibitors, Immunomodulators, steroids, and dietary adjustments.',
      'Emotional stress and flares are deeply connected via the gut-brain axis.'
    ],
    managementTips: [
      'Work with an IBD-specialized GI and registered dietitian on personalized food tolerance (e.g., IBD-AID, Low-FODMAP, Mediterranean).',
      'Keep a detailed symptom & trigger journal during flare transitions.',
      'Prioritize regular monitoring (calprotectin, colonoscopy, CRP) even during remission.',
      'Have an emergency flare-up kit ready with hydration electrolytes and doctor-approved relief.'
    ],
    recommendedOrgs: [
      {
        name: "Crohn's & Colitis Foundation",
        url: 'https://www.crohnscolitisfoundation.org',
        description: 'The premier non-profit dedicated to IBD research, patient support groups, and the IBD Help Center (1-888-MY-GUT-PAIN).'
      },
      {
        name: 'Color of Crohn’s & Chronic Illness',
        url: 'https://colorofcrohns.org',
        description: 'Improving the quality of life for BIPOC individuals affected by IBD, colorectal cancer, and digestive diseases.'
      },
      {
        name: 'MyCrohnsAndColitisTeam',
        url: 'https://www.mycrohnsandcolitisteam.com',
        description: 'A vibrant social network of over 170,000 members sharing real-world coping advice and encouragement.'
      }
    ],
    heroImage: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'hs',
    name: 'Hidradenitis Suppurativa',
    acronym: 'HS',
    summary: 'A painful, chronic inflammatory skin condition characterized by recurrent, deep, inflamed nodules, abscesses, and sinus tracts primarily in intertriginous areas (armpits, groin, under breasts).',
    symptoms: [
      'Painful, deep-seated nodules that can rupture and drain',
      'Sinus tract formation (tunnels connecting lesions under the skin)',
      'Significant pain, friction intolerance, and localized heat',
      'Post-inflammatory scarring and restriction of movement',
      'Profound psychological distress and social isolation'
    ],
    keyFacts: [
      'Frequently misdiagnosed as simple boils or poor hygiene; it is an immune-mediated autoinflammatory disorder of the follicular epithelium.',
      'Average diagnostic delay is 7 to 10 years.',
      'Treatments include advanced biologics (anti-TNF, IL-17 inhibitors), topical antiseptic washes (hibiclens, benzoyl peroxide), oral antibiotics, intralesional steroids, deroofing, and surgical excision.'
    ],
    managementTips: [
      'Wear breathable, seamless, moisture-wicking natural fibers to minimize skin friction.',
      'Adopt non-adherent foam dressings (such as silicone bordered foam) to prevent painful skin tears.',
      'Consult an HS specialty clinic or dermatologist specializing in follicular skin disorders.',
      'Join an HS peer support group to counter the emotional weight and isolation.'
    ],
    recommendedOrgs: [
      {
        name: 'HS Foundation',
        url: 'https://www.hs-foundation.org',
        description: 'Leading non-profit providing an HS Clinic locator, peer Buddy Program, clinical trials finder, and expert patient guides.'
      },
      {
        name: 'HS Connect',
        url: 'https://www.hsconnect.org',
        description: 'Patient-led global organization offering weekly virtual support groups, advocacy training, and mental health resources.'
      },
      {
        name: 'Hope for HS',
        url: 'https://www.hopeforhs.org',
        description: 'Grassroots organization delivering face-to-face and virtual support groups across the United States.'
      },
      {
        name: 'American Academy of Dermatology (AAD)',
        url: 'https://www.aad.org/public/diseases/a-z/hidradenitis-suppurativa-overview',
        description: 'Dermatologist-reviewed medical guidance on managing and treating Hidradenitis Suppurativa.'
      }
    ],
    heroImage: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'ibs',
    name: 'Irritable Bowel Syndrome',
    acronym: 'IBS',
    summary: 'A common disorder of the gut-brain interaction (DGBI) affecting the large intestine, characterized by abdominal cramping, bloating, gas, and altered bowel habits (IBS-C, IBS-D, or IBS-M).',
    symptoms: [
      'Recurrent abdominal cramping related to defecation',
      'Alternating constipation (IBS-C), diarrhea (IBS-D), or mixed (IBS-M)',
      'Bloating, gas, and visible abdominal distension',
      'Feeling of incomplete bowel evacuation',
      'Triggered by stress, food intolerances, and hormonal changes'
    ],
    keyFacts: [
      'Affects an estimated 10-15% of adults worldwide.',
      'Diagnosis is made through the Rome IV criteria after excluding organic diseases like Celiac or IBD.',
      'Therapies include dietary modification (Monash University Low FODMAP Diet), gut-directed hypnotherapy, neuromodulators, antispasmodics, and targeted probiotics.'
    ],
    managementTips: [
      'Work with a GI-specialized dietitian to complete a structured 3-phase Low FODMAP protocol (Elimination, Reintroduction, Personalization).',
      'Practice gut-directed mindfulness, diaphragmatic breathing, or gut hypnotherapy to calm the autonomic nervous system.',
      'Maintain regular meal timings and adequate soluble fiber intake (e.g. psyllium husk).'
    ],
    recommendedOrgs: [
      {
        name: 'IFFGD (International Foundation for GI Disorders)',
        url: 'https://www.aboutibs.org',
        description: 'The global authority for IBS education, symptom diaries, dietitian directories, and research updates.'
      },
      {
        name: 'Monash University FODMAP',
        url: 'https://www.monashfodmap.com',
        description: 'Pioneers of the Low FODMAP diet with the gold-standard food verification app.'
      },
      {
        name: 'Rome Foundation',
        url: 'https://theromefoundation.org',
        description: 'Leading global organization in the science and diagnosis of Disorders of Gut-Brain Interaction.'
      }
    ],
    heroImage: 'https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'lupus-other',
    name: 'Lupus & Other Autoimmune Conditions',
    acronym: 'SLE / RA / Hashimotos',
    summary: 'Systemic autoimmune conditions where the immune system mistakenly attacks healthy tissues, affecting the joints, skin, kidneys, brain, heart, and lungs.',
    symptoms: [
      'Extreme, unrelenting fatigue not relieved by rest',
      'Joint pain, swelling, and morning stiffness',
      'Malar "butterfly" rash across cheeks and nose, or photosensitivity',
      'Low-grade fevers and hair thinning',
      'Brain fog and cognitive fatigue'
    ],
    keyFacts: [
      '9 out of 10 people diagnosed with lupus are women, with disproportionate prevalence in women of color.',
      'Autoimmune conditions often cluster—having one increases the likelihood of developing another.',
      'Early diagnosis and targeted immunosuppressive or biologic treatments prevent long-term organ damage.'
    ],
    managementTips: [
      'Wear SPF 50+ broad-spectrum sunscreen daily, as UV radiation is a known trigger for lupus flares.',
      'Schedule rest intervals proactively before your body forces a crash.',
      'Track biomarker bloodwork (ANA, dsDNA, Complement levels, ESR, CRP) with your rheumatologist.'
    ],
    recommendedOrgs: [
      {
        name: 'Autoimmune Association',
        url: 'https://autoimmune.org',
        description: 'Dedicated to autoimmune advocacy, research, education, and patient empowerment across 100+ conditions.'
      },
      {
        name: 'Lupus Foundation of America',
        url: 'https://www.lupus.org',
        description: 'National organization devoted to solving the mystery of lupus and caring for affected patients.'
      },
      {
        name: 'Chronic Disease Coalition',
        url: 'https://chronicdiseasecoalition.org',
        description: 'Grassroots advocacy protecting patient rights, combating accumulator adjusters, and improving care access.'
      }
    ],
    heroImage: 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&w=800&q=80'
  }
];

export const ASSISTANCE_RESOURCES: AssistanceResource[] = [
  {
    id: 'pan-foundation',
    title: 'PAN Foundation (Patient Access Network)',
    category: 'financial',
    organization: 'PAN Foundation',
    description: 'Provides direct financial assistance to insured patients for out-of-pocket medication costs, copays, and travel expenses for chronic and rare conditions.',
    url: 'https://www.panfoundation.org',
    coverageTypes: ['Medication Copays', 'Health Insurance Premiums', 'Travel Assistance'],
    phone: '1-866-316-7263',
    highlight: true
  },
  {
    id: 'healthwell',
    title: 'HealthWell Foundation',
    category: 'financial',
    organization: 'HealthWell Foundation',
    description: 'An independent non-profit dedicated to bridging the financial gap for underinsured patients with chronic and life-altering illnesses, covering copays and pediatric treatments.',
    url: 'https://www.healthwellfoundation.org',
    coverageTypes: ['Prescription Copayments', 'Insurance Deductibles', 'Surgical Expenses'],
    phone: '1-800-675-8416',
    highlight: true
  },
  {
    id: 'paf-copay',
    title: 'Patient Advocate Foundation (PAF)',
    category: 'financial',
    organization: 'PAF Co-Pay Relief Program',
    description: 'Provides direct co-pay assistance to qualified patients who have been diagnosed with chronic illnesses, alongside free 1-on-1 case management for insurance appeals.',
    url: 'https://www.copays.org',
    coverageTypes: ['Direct Financial Aid', 'Insurance Navigation', 'Case Management'],
    phone: '1-866-512-3861',
    highlight: true
  },
  {
    id: 'needymeds',
    title: 'NeedyMeds National Database',
    category: 'financial',
    organization: 'NeedyMeds Inc.',
    description: 'A comprehensive national clearinghouse connecting patients with manufacturer assistance programs (PAPs), free/low-cost clinics, and prescription discount cards.',
    url: 'https://www.needymeds.org',
    coverageTypes: ['Patient Assistance Programs (PAPs)', 'Free Clinics', 'Discount Cards'],
    phone: '1-800-503-6897'
  },
  {
    id: 'clinical-trials',
    title: 'ClinicalTrials.gov Explorer',
    category: 'clinical_trial',
    organization: 'U.S. National Library of Medicine',
    description: 'Search active, recruiting clinical trials and breakthrough investigative therapies for Crohn’s, HS, Ulcerative Colitis, and autoimmune conditions.',
    url: 'https://clinicaltrials.gov',
    coverageTypes: ['Clinical Research', 'Experimental Biologics', 'No-Cost Trial Treatments']
  },
  {
    id: 'triage-health',
    title: 'Triage Health Legal & Financial Rights',
    category: 'advocacy',
    organization: 'Triage Health',
    description: 'Free, expert-led guidance on health insurance, disability benefits, FMLA leave, employment rights, and financial planning for chronic illness patients.',
    url: 'https://triagehealth.org',
    coverageTypes: ['Disability Rights', 'FMLA & Workplace Accommodations', 'Insurance Appeals']
  },
  {
    id: 'ibd-help-center',
    title: 'Crohn’s & Colitis IBD Help Center',
    category: 'support_group',
    organization: "Crohn's & Colitis Foundation",
    description: 'Speak directly with an IBD specialist for free, personalized information regarding treatments, clinical trials, insurance authorization, and local support groups.',
    url: 'https://www.crohnscolitisfoundation.org/ibd-help-center',
    coverageTypes: ['1-on-1 Specialist Helpline', 'Doctor Locators', 'Caregiver Circles'],
    phone: '1-888-694-8872',
    highlight: true
  }
];

export const DONATION_TIERS = [
  {
    amount: 25,
    title: 'Support a Brave Box™',
    description: 'Funds comfort items, journals, wellness resources, and personal encouragement cards for an autoimmune fighter facing a flare.',
    impact: '1 Complete Care Package Packed & Delivered'
  },
  {
    amount: 50,
    title: 'Bring Hope to a Family',
    description: 'Provides emergency grocery/gas gift cards and care package shipping for a family navigating medical travel or unexpected hospitalization.',
    impact: 'Emergency Support & Care Package for a Family'
  },
  {
    amount: 100,
    title: 'Expand Community Impact',
    description: 'Funds educational workshops, monthly virtual support circles, and chronic illness resource toolkits for underserved communities.',
    impact: '1 Full Month of Virtual Warrior Support Circles'
  },
  {
    amount: 250,
    title: 'Sponsor a Foundation Program',
    description: 'Directly finances major outreach campaigns, copay assistance navigation, and annual warrior scholarship initiatives.',
    impact: 'Program Sponsorship & Multiple Family Assistance'
  }
];
