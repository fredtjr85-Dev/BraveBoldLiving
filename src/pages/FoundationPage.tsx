import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import {
  FOUNDATION_PROGRAMS,
  AUTOIMMUNE_CONDITIONS,
  ASSISTANCE_RESOURCES,
  EXPANDED_RESOURCES
} from '../data/foundation';
import {
  AutoimmuneCondition,
  AssistanceResource,
  FoundationProgram
} from '../types';
import { LiveButterfly } from '../components/common/LiveButterfly';
import { ScrollReveal } from '../components/common/ScrollReveal';
import { AmbientFloatingButterflies } from '../components/common/AmbientFloatingButterflies';
import { BRAVE_BOLD_LIVING_BUTTERFLY_LOGO_DATA_URI } from '../assets/braveLogoData';
import {
  Shield,
  Heart,
  Package,
  ExternalLink,
  Phone,
  MapPin,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  Sparkles,
  BookOpen,
  HandHeart,
  Compass
} from 'lucide-react';

export const FoundationPage: React.FC = () => {
  const { submitInquiry } = useStore();
  const [selectedCondition, setSelectedCondition] = useState(AUTOIMMUNE_CONDITIONS[0].id);
  const [resourceFilter, setResourceFilter] = useState<string>('all');
  const [partnerType, setPartnerType] = useState('Community Partnership');
  const [partnerName, setPartnerName] = useState('');
  const [partnerOrg, setPartnerOrg] = useState('');
  const [partnerEmail, setPartnerEmail] = useState('');
  const [partnerPhone, setPartnerPhone] = useState('');
  const [partnerMessage, setPartnerMessage] = useState('');
  const [partnerSubmitted, setPartnerSubmitted] = useState(false);

  const activeCondition: AutoimmuneCondition =
    AUTOIMMUNE_CONDITIONS.find((c: AutoimmuneCondition) => c.id === selectedCondition) ||
    AUTOIMMUNE_CONDITIONS[0];

  const allResources = [...ASSISTANCE_RESOURCES, ...EXPANDED_RESOURCES];
  const filteredResources = allResources.filter((res: AssistanceResource) => {
    if (resourceFilter === 'all') return true;
    return res.category === resourceFilter;
  });

  const handlePartnerSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submitInquiry({
      name: `${partnerName} (${partnerOrg || 'Individual'})`,
      email: partnerEmail,
      phone: partnerPhone,
      subject: `Foundation Partnership: ${partnerType}`,
      category: 'partnership',
      message: `Partner Type: ${partnerType}\nOrganization: ${partnerOrg}\nMessage: ${partnerMessage}`
    });
    setPartnerSubmitted(true);
  };

  return (
    <div className="space-y-20 pb-24 overflow-hidden">
      <section className="foundation-gradient text-white py-16 lg:py-24 relative overflow-hidden border-b border-brave-800/40">
        <AmbientFloatingButterflies count={3} />
        <div className="absolute top-0 right-0 -mt-20 -mr-20 w-96 h-96 bg-brave-500/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-8 space-y-6">
              <ScrollReveal direction="up" delay={50}>
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brave-500/20 text-sunshine-300 text-xs font-bold uppercase tracking-wider border border-brave-400/30">
                  <Shield className="w-4 h-4 text-sunshine-400" />
                  <span>Community-Impact Initiative</span>
                </div>
              </ScrollReveal>
              <ScrollReveal direction="up" delay={150}>
                <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.15]">The Brave Bold Foundation</h1>
              </ScrollReveal>
              <ScrollReveal direction="up" delay={250}>
                <p className="text-base sm:text-xl text-stone-200 leading-relaxed font-serif italic">“Providing hope, encouragement, practical support, and resources to individuals and families facing chronic illness, hardship, and life's unexpected challenges.”</p>
              </ScrollReveal>
              <ScrollReveal direction="up" delay={350}>
                <p className="text-sm text-stone-300 leading-relaxed">Founded by <strong>Chrislene Terilus</strong> out of her personal battle with Crohn's disease, the Brave Bold Foundation is being built so no one has to walk through chronic illness alone. This page brings together the foundation's focus areas, community resources, autoimmune guides, and partnership information in one place.</p>
              </ScrollReveal>
              <ScrollReveal direction="up" delay={450}>
                <div className="flex flex-wrap gap-3.5 pt-2">
                  <a href="#foundation-focus" className="px-6 py-3.5 rounded-2xl bg-gradient-to-r from-sunshine-400 to-sunshine-500 hover:from-sunshine-300 hover:to-sunshine-400 text-stone-950 font-bold text-sm flex items-center gap-2 shadow-lg shadow-sunshine-500/20 transition-all hover:scale-[1.03]"><Heart className="w-4 h-4" /><span>Explore Foundation Focus Areas</span></a>
                  <a href="#autoimmune-resources" className="px-5 py-3.5 rounded-2xl bg-white/10 hover:bg-white/20 text-white font-semibold text-sm border border-white/20 transition-all hover:scale-[1.03]">Autoimmune Guides &darr;</a>
                  <a href="#assistance-directory" className="px-5 py-3.5 rounded-2xl bg-white/10 hover:bg-white/20 text-white font-semibold text-sm border border-white/20 transition-all hover:scale-[1.03]">Assistance Directory &darr;</a>
                  <a href="#resource-center" className="px-5 py-3.5 rounded-2xl bg-white/10 hover:bg-white/20 text-white font-semibold text-sm border border-white/20 transition-all hover:scale-[1.03]">Resource Center &darr;</a>
                </div>
              </ScrollReveal>
            </div>
            <div className="md:col-span-4 flex justify-center md:justify-end">
              <ScrollReveal direction="zoom" delay={200}>
                <div className="relative p-8 rounded-3xl bg-white/10 backdrop-blur-md border border-white/20 shadow-2xl flex flex-col items-center text-center space-y-3 hover-lift">
                  <div className="w-28 h-24 rounded-3xl bg-white p-2 flex items-center justify-center overflow-hidden"><img src={BRAVE_BOLD_LIVING_BUTTERFLY_LOGO_DATA_URI} alt="Brave Bold butterfly logo" className="w-full h-full object-contain" /></div>
                  <div className="font-serif font-bold text-lg text-white">Living Faith Over Flare</div>
                  <p className="text-xs text-stone-300">Symbol of transformation, courage, and renewed hope.</p>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal direction="up" delay={100}>
          <div className="rounded-3xl border border-amber-200 bg-amber-50 p-6 sm:p-8 shadow-sm">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="w-11 h-11 rounded-2xl bg-amber-100 text-amber-800 flex items-center justify-center shrink-0"><AlertCircle className="w-5 h-5" /></div>
              <div className="space-y-2">
                <h2 className="font-serif text-2xl font-bold text-stone-900">Current status</h2>
                <p className="text-sm text-stone-700 leading-relaxed">Brave Bold Foundation, Inc. is a Florida not-for-profit corporation. Federal 501(c)(3) approval is still in progress and has not yet been granted, so this page does not present the foundation as tax-exempt and does not ask for tax-deductible donations. The page is live now because the resource guides, focus areas, and community information below can still help people today.</p>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <ScrollReveal direction="left" delay={100}>
            <div className="p-8 rounded-3xl bg-white border border-brave-100 shadow-sm space-y-3 hover-lift h-full">
              <div className="w-10 h-10 rounded-2xl bg-brave-50 text-brave-800 flex items-center justify-center font-bold"><Compass className="w-5 h-5" /></div>
              <h2 className="font-serif text-2xl font-bold text-stone-900">Our Mission</h2>
              <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">To provide faith-based encouragement, education, advocacy, and practical support to individuals and families experiencing chronic illness, hardship, and life's challenges while inspiring hope, resilience, and community.</p>
            </div>
          </ScrollReveal>
          <ScrollReveal direction="right" delay={100}>
            <div className="p-8 rounded-3xl bg-white border border-brave-100 shadow-sm space-y-3 hover-lift h-full">
              <div className="w-10 h-10 rounded-2xl bg-sunshine-100 text-sunshine-800 flex items-center justify-center font-bold"><Sparkles className="w-5 h-5" /></div>
              <h2 className="font-serif text-2xl font-bold text-stone-900">Our Vision</h2>
              <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">A world where every individual—regardless of their circumstances or diagnosis—has access to hope, holistic support, and a caring community that empowers them to live bravely and boldly.</p>
            </div>
          </ScrollReveal>
        </div>
        <ScrollReveal direction="up" delay={150}>
          <div className="bg-gradient-to-r from-brave-50/80 via-white to-sunshine-50/50 rounded-3xl p-6 sm:p-10 border border-brave-200 shadow-md flex flex-col md:flex-row items-center gap-8 hover-lift">
            <div className="relative w-36 h-36 sm:w-44 sm:h-44 rounded-2xl overflow-hidden shadow-lg border-2 border-white shrink-0 bg-stone-100"><img src="/chrislene-portrait.jpg" alt="Chrislene Terilus - Foundation Founder" className="w-full h-full object-cover object-top" /></div>
            <div className="space-y-3 text-center md:text-left flex-1">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brave-100 text-brave-800 text-[11px] font-bold uppercase tracking-wider"><span>From the Founder's Heart</span></div>
              <h3 className="font-serif text-2xl font-bold text-stone-900">“No Autoimmune Warrior Should Ever Fight in Silence”</h3>
              <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">“Having lived through the uncertainty, isolation, and physical exhaustion of Crohn's flare-ups, I created the Brave Bold Foundation so patients and caregivers know they are never forgotten.”</p>
              <div className="font-bold text-xs text-brave-900">— Chrislene Terilus, Founder & Crohn's Warrior</div>
            </div>
          </div>
        </ScrollReveal>
      </section>

      <section id="foundation-focus" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 scroll-mt-28">
        <ScrollReveal direction="up" delay={50}>
          <div className="text-center max-w-3xl mx-auto space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-brave-800">Community Support in Development</span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-stone-900">Foundation Focus Areas</h2>
            <p className="text-xs sm:text-sm text-stone-600">These are the service areas the foundation is building around encouragement, practical guidance, resource navigation, and community storytelling.</p>
          </div>
        </ScrollReveal>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {FOUNDATION_PROGRAMS.map((prog: FoundationProgram, index: number) => (
            <ScrollReveal key={prog.id} direction="up" delay={index * 150}>
              <div className="bg-white rounded-3xl overflow-hidden shadow-md border border-stone-200 hover:shadow-xl hover:border-brave-300 transition-all duration-300 flex flex-col justify-between hover-lift h-full">
                <div className="p-6 sm:p-8 space-y-4">
                  <div className="flex items-center justify-between"><span className="px-3 py-1 rounded-full bg-brave-50 text-brave-800 font-bold text-xs border border-brave-200">{prog.name}</span><Package className="w-5 h-5 text-brave-600" /></div>
                  <h3 className="font-serif text-xl font-bold text-stone-900">{prog.tagline}</h3>
                  <p className="text-xs text-stone-600 leading-relaxed">{prog.description}</p>
                  <div className="space-y-2 pt-2 border-t border-stone-100">
                    {prog.features.map((feature) => (<div key={feature} className="flex items-start gap-2 text-xs text-stone-700"><CheckCircle2 className="w-4 h-4 text-brave-700 shrink-0 mt-0.5" /><span>{feature}</span></div>))}
                  </div>
                </div>
                <div className="px-6 sm:px-8 py-4 bg-brave-50/70 border-t border-brave-100 text-xs font-semibold text-brave-900">{prog.impactStat}</div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>


      <section id="resource-center" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 scroll-mt-28">
        <ScrollReveal direction="up" delay={50}>
          <div className="text-center max-w-3xl mx-auto space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-brave-800">Start Where You Are</span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-stone-900">Autoimmune Resource Center</h2>
            <p className="text-xs sm:text-sm text-stone-600">Whether you are newly diagnosed, still exploring symptoms, supporting a loved one, or looking for financial and medical help, start with the pathway that fits your situation. These resources are educational and do not replace medical care.</p>
          </div>
        </ScrollReveal>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            { title:'Newly Diagnosed', text:'Learn the basics, prepare questions for your specialist, understand lab tests, and find condition-specific organizations and support groups.', href:'#assistance-directory', cta:'Newly diagnosed resources' },
            { title:'Exploring Symptoms', text:'Track patterns, family history, triggers, and what makes symptoms better or worse. Bring notes and photos to your clinician; urgent or severe symptoms need prompt medical care.', href:'#assistance-directory', cta:'Pre-diagnosis resources' },
            { title:'Families & Caregivers', text:'Find caregiver education, care-planning tools, peer support, respite information, and help supporting a loved one without carrying everything alone.', href:'#assistance-directory', cta:'Family resources' },
            { title:'Financial & Medical Help', text:'Search copay funds, medication assistance, local 211 referrals, clinical trials, disability information, and workplace-accommodation guidance.', href:'#assistance-directory', cta:'Financial and medical help' }
          ].map((card) => (
            <div key={card.title} className="bg-white rounded-3xl border border-stone-200 shadow-sm p-6 space-y-3 hover-lift">
              <h3 className="font-serif text-xl font-bold text-stone-900">{card.title}</h3>
              <p className="text-xs text-stone-600 leading-relaxed">{card.text}</p>
              <a href={card.href} className="inline-flex items-center gap-1.5 text-xs font-bold text-brave-800 hover:text-brave-600">{card.cta} <ArrowRight className="w-3.5 h-3.5" /></a>
            </div>
          ))}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          <div className="bg-brave-50 rounded-3xl border border-brave-100 p-6 space-y-3">
            <h3 className="font-serif text-xl font-bold text-stone-900">Symptom notes to bring to a doctor</h3>
            <ul className="space-y-2 text-xs text-stone-700">
              {['When symptoms started and how long they last','What makes symptoms better or worse','Flares, remissions, fevers, rashes, joint swelling, bowel changes, fatigue, or pain patterns','Family history of autoimmune or chronic conditions','Medicines, supplements, recent infections, and major stressors','Photos of rashes, swelling, lesions, or visible changes with dates'].map((item) => (<li key={item} className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-brave-700 shrink-0 mt-0.5" />{item}</li>))}
            </ul>
          </div>
          <div className="bg-white rounded-3xl border border-stone-200 p-6 space-y-3">
            <h3 className="font-serif text-xl font-bold text-stone-900">Questions to ask</h3>
            <ul className="space-y-2 text-xs text-stone-700">
              {['What conditions could explain these symptoms?','Which tests are needed, and what will they show or not show?','Should I see a rheumatologist, gastroenterologist, dermatologist, neurologist, endocrinologist, or another specialist?','What symptoms should prompt urgent care or a same-day call?','What treatment options exist, and what are the risks and benefits?','How can I get help affording medication, labs, travel, or time away from work?'].map((item) => (<li key={item} className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-sunshine-600 shrink-0 mt-0.5" />{item}</li>))}
            </ul>
          </div>
          <div className="bg-amber-50 rounded-3xl border border-amber-200 p-6 space-y-3">
            <h3 className="font-serif text-xl font-bold text-stone-900">Get prompt care for warning signs</h3>
            <p className="text-xs text-stone-700 leading-relaxed">Seek urgent medical care for severe or rapidly worsening symptoms such as trouble breathing, chest pain, fainting, signs of infection with fever, uncontrolled bleeding, severe abdominal pain, sudden weakness or vision changes, or thoughts of harming yourself. In the U.S., call 911 for emergencies or 988 for crisis support.</p>
          </div>
        </div>
      </section>

      <section id="autoimmune-resources" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 scroll-mt-28">
        <ScrollReveal direction="up" delay={50}>
          <div className="text-center max-w-3xl mx-auto space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-brave-800">Learn and Navigate</span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-stone-900">Autoimmune Resource Guides</h2>
            <p className="text-xs sm:text-sm text-stone-600">Educational starting points for understanding common chronic conditions and finding established patient-support organizations. This information does not replace medical care.</p>
          </div>
        </ScrollReveal>
        <div className="flex flex-wrap justify-center gap-2">
          {AUTOIMMUNE_CONDITIONS.map((condition) => (
            <button key={condition.id} onClick={() => setSelectedCondition(condition.id)} className={`px-4 py-2 rounded-full text-xs font-bold border transition-all ${selectedCondition === condition.id ? 'bg-brave-800 text-white border-brave-800 shadow-sm' : 'bg-white text-stone-700 border-stone-200 hover:border-brave-300 hover:text-brave-900'}`}>{condition.name}</button>
          ))}
        </div>
        <ScrollReveal direction="up" delay={100}>
          <div className="bg-white rounded-3xl border border-stone-200 shadow-md overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-5 min-h-64 bg-stone-100"><img src={activeCondition.heroImage} alt={activeCondition.name} className="w-full h-full object-cover" /></div>
              <div className="lg:col-span-7 p-6 sm:p-8 space-y-5">
                <div><div className="text-xs font-bold uppercase tracking-wider text-brave-700">{activeCondition.acronym}</div><h3 className="font-serif text-3xl font-bold text-stone-900">{activeCondition.name}</h3><p className="text-sm text-stone-600 leading-relaxed mt-2">{activeCondition.summary}</p></div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div><h4 className="font-bold text-sm text-stone-900 mb-2">Common symptoms</h4><ul className="space-y-1.5 text-xs text-stone-600">{activeCondition.symptoms.slice(0, 4).map((symptom) => (<li key={symptom} className="flex gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-brave-700 shrink-0 mt-0.5" />{symptom}</li>))}</ul></div>
                  <div><h4 className="font-bold text-sm text-stone-900 mb-2">Helpful next steps</h4><ul className="space-y-1.5 text-xs text-stone-600">{activeCondition.managementTips.slice(0, 4).map((tip) => (<li key={tip} className="flex gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-sunshine-600 shrink-0 mt-0.5" />{tip}</li>))}</ul></div>
                </div>
                <div className="pt-2 border-t border-stone-100"><h4 className="font-bold text-sm text-stone-900 mb-2">Established support organizations</h4><div className="flex flex-wrap gap-2">{activeCondition.recommendedOrgs.map((org) => (<a key={org.url} href={org.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full bg-brave-50 text-brave-900 text-xs font-bold border border-brave-100 hover:bg-brave-100">{org.name} <ExternalLink className="w-3.5 h-3.5" /></a>))}</div></div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>

      <section id="assistance-directory" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 scroll-mt-28">
        <ScrollReveal direction="up" delay={50}>
          <div className="text-center max-w-3xl mx-auto space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-brave-800">Practical Help</span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-stone-900">Assistance Resource Directory</h2>
            <p className="text-xs sm:text-sm text-stone-600">A starting directory for medication, copay, patient-assistance, and support resources. Always confirm current eligibility and fund status directly with each organization.</p>
          </div>
        </ScrollReveal>
        <div className="flex flex-wrap justify-center gap-2">
          {[{id:'all',label:'All Resources'},{id:'newly_diagnosed',label:'Newly Diagnosed'},{id:'pre_diagnosis',label:'Exploring Symptoms'},{id:'medical',label:'Medical Help'},{id:'financial',label:'Financial Help'},{id:'support_group',label:'Support Groups'},{id:'family',label:'Families & Caregivers'},{id:'mental_health',label:'Mental Health'},{id:'work_rights',label:'Work & Disability'},{id:'local_help',label:'Local Help'},{id:'advocacy',label:'Advocacy'},{id:'clinical_trial',label:'Clinical Trials'}].map((filter) => (
            <button key={filter.id} onClick={() => setResourceFilter(filter.id)} className={`px-4 py-2 rounded-full text-xs font-bold border capitalize transition-all ${resourceFilter === filter.id ? 'bg-brave-800 text-white border-brave-800 shadow-sm' : 'bg-white text-stone-700 border-stone-200 hover:border-brave-300 hover:text-brave-900'}`}>{filter.label}</button>
          ))}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredResources.map((resource: AssistanceResource) => (
            <div key={resource.id} className="bg-white rounded-3xl border border-stone-200 shadow-sm p-6 space-y-3 hover-lift">
              <div className="flex items-start justify-between gap-3"><div><div className="text-[11px] font-bold uppercase tracking-wider text-brave-700">{resource.category.replace(/_/g, ' ')}</div><h3 className="font-serif text-lg font-bold text-stone-900 leading-snug">{resource.title}</h3></div><BookOpen className="w-5 h-5 text-brave-700 shrink-0" /></div>
              <p className="text-xs text-stone-600 leading-relaxed">{resource.description}</p>
              <div className="text-xs text-stone-500">{resource.organization}</div><div className="flex flex-wrap gap-1.5">{resource.coverageTypes.map((type) => (<span key={type} className="px-2 py-1 rounded-full bg-stone-100 text-[10px] font-bold text-stone-600">{type}</span>))}</div>{(resource.phone || resource.address) && (<div className="space-y-1.5 text-[11px] text-stone-600">{resource.phone && (<div className="flex items-center gap-1.5"><Phone className="w-3.5 h-3.5 text-brave-700 shrink-0" /><a href={`tel:${resource.phone.replace(/[^0-9+]/g, '')}`} className="font-bold text-brave-800 hover:text-brave-600">{resource.phone}</a></div>)}{resource.address && (<div className="flex items-start gap-1.5"><MapPin className="w-3.5 h-3.5 text-brave-700 shrink-0 mt-0.5" /><span>{resource.address}</span></div>)}</div>)}
              <div className="flex flex-wrap gap-3 pt-1"><a href={resource.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-xs font-bold text-brave-800 hover:text-brave-600">Visit resource <ExternalLink className="w-3.5 h-3.5" /></a>{resource.phone && (<a href={`tel:${resource.phone.replace(/[^0-9]/g, '')}`} className="inline-flex items-center gap-1.5 text-xs font-bold text-stone-700 hover:text-brave-800"><Phone className="w-3.5 h-3.5" /> {resource.phone}</a>)}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brave-50 text-brave-800 text-xs font-bold uppercase tracking-wider border border-brave-100"><HandHeart className="w-4 h-4" /><span>Partner With Us</span></div>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-stone-900">Help Build the Foundation's Community Reach</h2>
            <p className="text-sm text-stone-600 leading-relaxed">Churches, community groups, healthcare advocates, volunteers, and local partners can use this form to start a conversation about encouragement events, resource sharing, storytelling, and future community support.</p>
            <Link to="/contact" className="inline-flex items-center gap-2 text-sm font-bold text-brave-800 hover:text-brave-600">Contact Brave Bold Living <ArrowRight className="w-4 h-4" /></Link>
          </div>
          <div className="lg:col-span-7 bg-white rounded-3xl border border-stone-200 shadow-md p-6 sm:p-8">
            {partnerSubmitted ? (
              <div className="text-center py-10 space-y-3"><CheckCircle2 className="w-12 h-12 text-brave-700 mx-auto" /><h3 className="font-serif text-2xl font-bold text-stone-900">Thank you for reaching out</h3><p className="text-sm text-stone-600">Your partnership message has been received through the Brave Bold Living contact system.</p></div>
            ) : (
              <form onSubmit={handlePartnerSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2"><label className="block text-xs font-bold text-stone-700 mb-1.5">Partnership type</label><select value={partnerType} onChange={(e) => setPartnerType(e.target.value)} className="w-full px-4 py-3 rounded-2xl border border-stone-200 text-sm focus:outline-none focus:ring-2 focus:ring-brave-300"><option>Community Partnership</option><option>Church Partnership</option><option>Volunteer Interest</option><option>Resource Sharing</option><option>Storytelling / Media</option><option>Other</option></select></div>
                <div><label className="block text-xs font-bold text-stone-700 mb-1.5">Your name</label><input required value={partnerName} onChange={(e) => setPartnerName(e.target.value)} className="w-full px-4 py-3 rounded-2xl border border-stone-200 text-sm focus:outline-none focus:ring-2 focus:ring-brave-300" /></div>
                <div><label className="block text-xs font-bold text-stone-700 mb-1.5">Organization</label><input value={partnerOrg} onChange={(e) => setPartnerOrg(e.target.value)} className="w-full px-4 py-3 rounded-2xl border border-stone-200 text-sm focus:outline-none focus:ring-2 focus:ring-brave-300" /></div>
                <div><label className="block text-xs font-bold text-stone-700 mb-1.5">Email</label><input required type="email" value={partnerEmail} onChange={(e) => setPartnerEmail(e.target.value)} className="w-full px-4 py-3 rounded-2xl border border-stone-200 text-sm focus:outline-none focus:ring-2 focus:ring-brave-300" /></div>
                <div><label className="block text-xs font-bold text-stone-700 mb-1.5">Phone</label><input value={partnerPhone} onChange={(e) => setPartnerPhone(e.target.value)} className="w-full px-4 py-3 rounded-2xl border border-stone-200 text-sm focus:outline-none focus:ring-2 focus:ring-brave-300" /></div>
                <div className="sm:col-span-2"><label className="block text-xs font-bold text-stone-700 mb-1.5">Message</label><textarea required rows={4} value={partnerMessage} onChange={(e) => setPartnerMessage(e.target.value)} className="w-full px-4 py-3 rounded-2xl border border-stone-200 text-sm focus:outline-none focus:ring-2 focus:ring-brave-300" /></div>
                <button type="submit" className="sm:col-span-2 px-6 py-3.5 rounded-2xl bg-brave-800 hover:bg-brave-700 text-white font-bold text-sm transition-all">Send Partnership Message</button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
