import { AutoimmuneCondition, AssistanceResource, FoundationProgram } from '../types';

export const FOUNDATION_PROGRAMS: FoundationProgram[] = [
  {
    id: 'brave-boxes',
    name: 'Brave Boxes™',
    tagline: 'Care packages designed to offer tangible encouragement during difficult health seasons.',
    description: 'Care packages thoughtfully designed to encourage individuals facing autoimmune flare-ups, hospital stays, surgery, or difficult health transitions.',
    iconName: 'Package',
    features: [
      'Inspirational Guided Journals & Devotionals',
      'Comfort items: plush blankets, thermal mugs & organic teas',
      'Handwritten encouragement & prayer cards',
      'Pharmacy / grocery support gift cards (when funded)',
      'Flare-up management guides & wellness tools'
    ],
    impactStat: 'Focused on encouragement, comfort items, prayer cards, and practical support.',
    image: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'faith-over-flare',
    name: 'Faith Over Flare™',
    tagline: 'Support-circle initiative for honest conversation and spiritual encouragement.',
    description: 'A support-circle initiative focused on honest conversation, wellness education, and spiritual strengthening for those living with chronic illness.',
    iconName: 'HeartHandshake',
    features: [
      'Virtual support-circle gatherings',
      'Prayer and breathing reset sessions',
      'Peer encouragement and mentorship connections',
      'Mental health and grief support resources'
    ],
    impactStat: 'Focused on community, encouragement, and faith-based support.',
    image: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'brave-steps-forward',
    name: 'Brave Steps Forward™',
    tagline: 'Resource navigation for medication, copay, and assistance information.',
    description: 'Helping people find information about grant funds, copay cards, and assistance programs that may help with high medical costs.',
    iconName: 'ShieldCheck',
    features: [
      'Grant application information and navigation',
      'Directory of copay cards and assistance funds',
      'Information about medical travel assistance options',
      'Patient rights and insurance appeal resources'
    ],
    impactStat: 'Focused on resource navigation and practical next steps.',
    image: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'still-standing-stories',
    name: 'Still Standing Stories™',
    tagline: 'Amplifying the voices of courage and breaking the stigma of invisible illness.',
    description: 'A storytelling initiative focused on resilience, patient journeys, and patient-centered empathy.',
    iconName: 'Sparkles',
    features: [
      'Story spotlights for blog and podcast concepts',
      'Community storytelling and encouragement features',
      'Educational conversations for churches and workplaces',
      'Resilience stories and encouragement resources'
    ],
    impactStat: 'Focused on storytelling, dignity, and encouragement.',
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
    coverageTypes: ['Medication Copays', 'Health Insurance Premiums', 'Travel Assistance'], address: 'PAN Foundation, PO Box 2955, Clinton, IA 52733 (reimbursement mailing address)',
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
    coverageTypes: ['Prescription Copayments', 'Insurance Deductibles', 'Surgical Expenses'], address: 'HealthWell Contact Center, P.O. Box 489, Buckeystown, MD 21717',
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
    coverageTypes: ['Direct Financial Aid', 'Insurance Navigation', 'Case Management'], address: '421 Butler Farm Road, Hampton, VA 23666',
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
    coverageTypes: ['Patient Assistance Programs (PAPs)', 'Free Clinics', 'Discount Cards'], address: '50 Whittemore St., Gloucester, MA 01930',
    phone: '1-800-503-6897'
  },
  {
    id: 'clinical-trials',
    title: 'ClinicalTrials.gov Explorer',
    category: 'clinical_trial',
    organization: 'U.S. National Library of Medicine',
    description: 'Search active, recruiting clinical trials and breakthrough investigative therapies for Crohn’s, HS, Ulcerative Colitis, and autoimmune conditions.',
    url: 'https://clinicaltrials.gov',
    coverageTypes: ['Clinical Research', 'Experimental Biologics', 'No-Cost Trial Treatments'], phone: '888-346-3656', address: 'National Library of Medicine, 8600 Rockville Pike, Bethesda, MD 20894'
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
    coverageTypes: ['1-on-1 Specialist Helpline', 'Doctor Locators', 'Caregiver Circles'], address: '733 Third Ave, Suite 510, New York, NY 10017',
    phone: '1-888-694-8872',
    highlight: true
  }
];

export const EXPANDED_RESOURCES: AssistanceResource[] = [
  { id:'autoimmune-association-patient-support', title:'Autoimmune Association Patient Support', category:'newly_diagnosed', organization:'Autoimmune Association', description:'Patient support hub with diagnosis tips, finding a physician, health-insurance guidance, question prompt lists, prescription assistance, support groups, nutrition resources, disability information, and young-adult resources.', url:'https://autoimmune.org/resource-center/patient-support/', coverageTypes:['Diagnosis Tips','Finding a Physician','Support Groups','Insurance Guidance'], phone:'586-776-3900', highlight:true },
  { id:'autoimmune-symptoms-to-solutions', title:'Symptoms to Solutions Guides', category:'pre_diagnosis', organization:'Autoimmune Association', description:'Guides and videos that help people describe symptoms, notice patterns, ask informed questions, and work with a doctor toward better care—especially helpful when symptoms are confusing or a diagnosis is still being explored.', url:'https://autoimmune.org/symptoms-to-solutions/', coverageTypes:['Symptom Communication','Disease Guides','Doctor Questions'], highlight:true },
  { id:'medlineplus-autoimmune', title:'MedlinePlus: Autoimmune Diseases', category:'medical', organization:'U.S. National Library of Medicine', description:'Plain-language overview of autoimmune diseases, common symptoms, why diagnosis can take time, family-history and symptom-tracking tips, and treatment basics.', url:'https://medlineplus.gov/autoimmunediseases.html', coverageTypes:['Symptoms','Diagnosis','Treatment Basics'], highlight:true },
  { id:'autoimmune-support-groups', title:'Autoimmune Support Groups', category:'support_group', organization:'Autoimmune Association', description:'Information on connecting with autoimmune support communities and resources for starting a local or virtual support group.', url:'https://autoimmune.org/resource-center/patient-support/support-groups/', coverageTypes:['Peer Support','Virtual Groups','Local Groups'], highlight:true },
  { id:'mayo-clinic-connect-autoimmune', title:'Mayo Clinic Connect: Autoimmune Diseases', category:'support_group', organization:'Mayo Clinic Connect', description:'Online patient community where people living with autoimmune conditions and caregivers can ask questions, share experiences, and learn from others.', url:'https://connect.mayoclinic.org/discussion/local-meetings/', coverageTypes:['Online Community','Peer Discussion','Caregiver Support'] },
  { id:'crohns-colitis-support', title:'Crohn’s & Colitis Foundation Support', category:'support_group', organization:"Crohn's & Colitis Foundation", description:'IBD education, support groups, Camp Oasis information, clinical-trial information, and the IBD Help Center for Crohn’s disease and ulcerative colitis patients and caregivers.', url:'https://www.crohnscolitisfoundation.org', coverageTypes:['IBD Support Groups','Caregiver Resources','Clinical Trials'], phone:'1-888-694-8872', highlight:true },
  { id:'hs-foundation-resources', title:'HS Foundation Patient Resources', category:'medical', organization:'HS Foundation', description:'Hidradenitis suppurativa clinic locator, patient guides, peer Buddy Program information, and clinical-trial resources.', url:'https://www.hs-foundation.org', coverageTypes:['HS Clinics','Patient Guides','Peer Support'] },
  { id:'hs-connect-support', title:'HS Connect Support Groups', category:'support_group', organization:'HS Connect', description:'Patient-led HS support, virtual support groups, advocacy resources, and mental-health support for people living with hidradenitis suppurativa.', url:'https://www.hsconnect.org', coverageTypes:['Virtual Support Groups','Advocacy','Mental Health'] },
  { id:'lupus-foundation-resources', title:'Lupus Foundation of America Resources', category:'medical', organization:'Lupus Foundation of America', description:'Lupus education, symptom and diagnosis information, support resources, research updates, and help finding lupus support.', url:'https://www.lupus.org', coverageTypes:['Lupus Education','Support','Research Updates'] },
  { id:'arthritis-foundation-resources', title:'Arthritis Foundation Resources', category:'medical', organization:'Arthritis Foundation', description:'Education and support for rheumatoid arthritis, psoriatic arthritis, juvenile arthritis, and other arthritis-related autoimmune conditions, including treatment and daily-living guidance.', url:'https://www.arthritis.org', coverageTypes:['RA Education','Daily Living','Support'] },
  { id:'national-ms-society', title:'National Multiple Sclerosis Society', category:'medical', organization:'National MS Society', description:'MS education, symptom and treatment information, support programs, financial-resource navigation, and help for families and care partners.', url:'https://www.nationalmssociety.org', coverageTypes:['MS Education','Family Support','Resource Navigation'] },
  { id:'medicine-assistance-tool', title:'Medicine Assistance Tool', category:'financial', organization:'PhRMA Foundation', description:'Search tool for patient assistance programs that may help eligible patients afford prescription medicines.', url:'https://www.medicineassistancetool.org', coverageTypes:['Prescription Assistance','Manufacturer Programs'], phone:'571-350-8643' },
  { id:'rxassist', title:'RxAssist Patient Assistance Directory', category:'financial', organization:'RxAssist', description:'Directory of patient assistance programs and medication-access resources for people who cannot afford prescriptions.', url:'https://www.rxassist.org', coverageTypes:['Medication Assistance','PAP Directory'] },
  { id:'good-days', title:'Good Days Financial Assistance', category:'financial', organization:'Good Days', description:'Financial assistance programs for people with chronic, rare, and life-altering conditions who need help with treatment-related costs.', url:'https://www.mygooddays.org', coverageTypes:['Copay Assistance','Treatment Costs'], phone:'877-968-7233' },
  { id:'fundfinder', title:'FundFinder Assistance Fund Alerts', category:'financial', organization:'PAN Foundation', description:'Free tool to track patient assistance funds and receive alerts when disease-specific funds open at PAN and other charitable organizations.', url:'https://www.panfoundation.org', coverageTypes:['Fund Alerts','Copay Funds','Wait Lists'], phone:'1-866-316-7263' },
  { id:'211-local-help', title:'211 Local Health and Human Services', category:'local_help', organization:'United Way 211', description:'Free, confidential local referrals for health care, food, housing, transportation, utility help, caregiver support, and other community services. Dial 211 in most U.S. communities.', url:'https://www.211.org', coverageTypes:['Local Referrals','Food & Housing Help','Transportation'], phone:'211', highlight:true },
  { id:'findhelp-local-services', title:'findhelp Local Services Search', category:'local_help', organization:'findhelp', description:'Search free and reduced-cost local services such as medical care, food, housing, transportation, legal help, and financial assistance by ZIP code.', url:'https://www.findhelp.org', coverageTypes:['Local Services','Medical Care','Financial Help'] },
  { id:'caregiver-action-network', title:'Caregiver Action Network', category:'family', organization:'Caregiver Action Network', description:'Free education, peer support, condition-specific caregiver guidance, and a national caregiver help desk for family caregivers of people with chronic conditions.', url:'https://www.caregiveraction.org', coverageTypes:['Caregiver Education','Peer Support','Help Desk'], phone:'855-227-3640', highlight:true },
  { id:'family-caregiver-alliance', title:'Family Caregiver Alliance', category:'family', organization:'Family Caregiver Alliance', description:'Caregiver education, care-planning tools, webinars, support information, and state-by-state help finding caregiver programs and services.', url:'https://www.caregiver.org', coverageTypes:['Care Planning','State Resources','Caregiver Education'], phone:'800-445-8106', highlight:true },
  { id:'aarp-family-caregiving', title:'AARP Family Caregiving', category:'family', organization:'AARP', description:'Family caregiving guides, local resource information, community support, and practical help for people caring for a loved one with chronic illness or disability.', url:'https://www.aarp.org/caregiving/local/national-resources-for-caregivers/', coverageTypes:['Caregiver Guides','Local Resources','Community Support'], phone:'877-333-5885' },
  { id:'nami-support', title:'NAMI Mental Health Support', category:'mental_health', organization:'National Alliance on Mental Illness', description:'Mental-health education, support groups, family support, and helpline resources for people living with chronic illness and the people who love them.', url:'https://www.nami.org', coverageTypes:['Support Groups','Family Support','Mental Health Education'], phone:'800-950-6264', highlight:true },
  { id:'988-lifeline', title:'988 Suicide and Crisis Lifeline', category:'mental_health', organization:'988 Lifeline', description:'Free, confidential 24/7 crisis support in the U.S. by phone or text at 988 for emotional distress, suicidal thoughts, or crisis support.', url:'https://988lifeline.org', coverageTypes:['24/7 Crisis Support','Phone/Text/Chat'], phone:'988', highlight:true },
  { id:'job-accommodation-network', title:'Job Accommodation Network (JAN)', category:'work_rights', organization:'U.S. Department of Labor ODEP', description:'Free guidance on workplace accommodations, disability employment rights, FMLA-related questions, and practical accommodation ideas for chronic conditions.', url:'https://askjan.org', coverageTypes:['Workplace Accommodations','Disability Rights','Employment Help'], phone:'800-526-7234' },
  { id:'ssa-disability', title:'Social Security Disability Information', category:'work_rights', organization:'Social Security Administration', description:'Official information on Social Security Disability Insurance (SSDI), Supplemental Security Income (SSI), eligibility, and how to apply.', url:'https://www.ssa.gov/disability', coverageTypes:['SSDI','SSI','Disability Applications'], phone:'800-772-1213' },
  { id:'patient-advocate-foundation', title:'Patient Advocate Foundation Case Management', category:'advocacy', organization:'Patient Advocate Foundation', description:'Free case management and resource navigation for insurance problems, access to care, medical debt concerns, and chronic-disease support.', url:'https://www.patientadvocate.org', coverageTypes:['Case Management','Insurance Appeals','Medical Debt Help'], phone:'800-532-5274' },
  { id:'clinicaltrials-autoimmune', title:'ClinicalTrials.gov: Autoimmune Studies', category:'clinical_trial', organization:'U.S. National Library of Medicine', description:'Search recruiting and active clinical studies for autoimmune and chronic inflammatory conditions; discuss risks, benefits, and eligibility with your care team.', url:'https://clinicaltrials.gov', coverageTypes:['Clinical Trials','Research Studies','New Treatments'] },
  { id:'lab-tests-online', title:'Lab Tests Online', category:'pre_diagnosis', organization:'Testing.com / Lab Tests Online', description:'Plain-language explanations of common lab tests—such as ANA, CRP, ESR, complement, and autoantibody tests—to help patients understand results and prepare questions for their clinician.', url:'https://www.testing.com', coverageTypes:['Lab Test Explanations','ANA/CRP/ESR','Test Preparation'] },
  { id:'nih-niams-autoimmune', title:'NIAMS Autoimmune Disease Information', category:'medical', organization:'National Institute of Arthritis and Musculoskeletal and Skin Diseases', description:'NIH information on autoimmune diseases affecting joints, muscles, bones, and skin, including lupus, rheumatoid arthritis, scleroderma, and related conditions.', url:'https://www.niams.nih.gov/health-topics/autoimmune-diseases', coverageTypes:['NIH Education','Lupus/RA/Scleroderma','Research'] }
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
