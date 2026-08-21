import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import {
  FOUNDATION_PROGRAMS,
  AUTOIMMUNE_CONDITIONS,
  ASSISTANCE_RESOURCES
} from '../data/foundation';
import {
  AutoimmuneCondition,
  AssistanceResource,
  FoundationProgram
} from '../types';
import { LiveButterfly } from '../components/common/LiveButterfly';
import { ScrollReveal } from '../components/common/ScrollReveal';
import { AmbientFloatingButterflies } from '../components/common/AmbientFloatingButterflies';
import {
  Shield,
  Heart,
  Package,
  ExternalLink,
  Phone,
  CheckCircle2,
  AlertCircle,
  CheckSquare,
  Square,
  ArrowRight,
  Sparkles
} from 'lucide-react';

export const FoundationPage: React.FC<{
  onOpenBraveBox?: () => void;
  onOpenDonate?: () => void;
}> = ({ onOpenBraveBox, onOpenDonate }) => {
  const { submitInquiry } = useStore();
  const [selectedCondition, setSelectedCondition] = useState(AUTOIMMUNE_CONDITIONS[0].id);
  const [resourceFilter, setResourceFilter] = useState<string>('all');
  const [checklist, setChecklist] = useState<Record<string, boolean>>({
    item1: true,
    item2: true,
    item3: false,
    item4: false,
    item5: false,
    item6: false,
    item7: false
  });

  // Partner Form State
  const [partnerType, setPartnerType] = useState('Church Partnership');
  const [partnerName, setPartnerName] = useState('');
  const [partnerOrg, setPartnerOrg] = useState('');
  const [partnerEmail, setPartnerEmail] = useState('');
  const [partnerPhone, setPartnerPhone] = useState('');
  const [partnerMessage, setPartnerMessage] = useState('');
  const [partnerSubmitted, setPartnerSubmitted] = useState(false);

  const activeCondition: AutoimmuneCondition =
    AUTOIMMUNE_CONDITIONS.find((c: AutoimmuneCondition) => c.id === selectedCondition) ||
    AUTOIMMUNE_CONDITIONS[0];

  const filteredResources = ASSISTANCE_RESOURCES.filter((res: AssistanceResource) => {
    if (resourceFilter === 'all') return true;
    return res.category === resourceFilter;
  });

  const toggleChecklist = (key: string) => {
    setChecklist(prev => ({ ...prev, [key]: !prev[key] }));
  };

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
      {/* 1. Foundation Hero Header with Live Butterfly */}
      <section className="foundation-gradient text-white py-16 lg:py-24 relative overflow-hidden border-b border-brave-800/40">
        <AmbientFloatingButterflies count={3} />

        <div className="absolute top-0 right-0 -mt-20 -mr-20 w-96 h-96 bg-brave-500/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-8 space-y-6">
              <ScrollReveal direction="up" delay={50}>
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brave-500/20 text-sunshine-300 text-xs font-bold uppercase tracking-wider border border-brave-400/30">
                  <Shield className="w-4 h-4 text-sunshine-400" />
                  <span>501(c)(3) Non-Profit Mission Branch</span>
                </div>
              </ScrollReveal>

              <ScrollReveal direction="up" delay={150}>
                <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.15]">
                  The Brave Bold Foundation
                </h1>
              </ScrollReveal>

              <ScrollReveal direction="up" delay={250}>
                <p className="text-base sm:text-xl text-stone-200 leading-relaxed font-serif italic">
                  “Providing hope, encouragement, practical support, and resources to individuals and families facing chronic illness, hardship, and life's unexpected challenges.”
                </p>
              </ScrollReveal>

              <ScrollReveal direction="up" delay={350}>
                <p className="text-sm text-stone-300 leading-relaxed">
                  Founded by <strong>Chrislene Terilus</strong> out of her personal battle with Crohn's disease, our non-profit exists so that no one walks through chronic illness alone. We provide verified autoimmune navigation, free <strong>Brave Boxes™ care packages</strong>, financial assistance guides, and spiritual sanctuary.
                </p>
              </ScrollReveal>

              <ScrollReveal direction="up" delay={450}>
                <div className="flex flex-wrap gap-3.5 pt-2">
                  <button
                    onClick={onOpenBraveBox}
                    className="px-6 py-3.5 rounded-2xl bg-gradient-to-r from-sunshine-400 to-sunshine-500 hover:from-sunshine-300 hover:to-sunshine-400 text-stone-950 font-bold text-sm flex items-center gap-2 shadow-lg shadow-sunshine-500/20 transition-all hover:scale-[1.03]"
                  >
                    <Package className="w-4 h-4" />
                    <span>Request a Brave Box™</span>
                  </button>

                  <button
                    onClick={onOpenDonate}
                    className="px-6 py-3.5 rounded-2xl bg-brave-700 hover:bg-brave-600 text-white font-bold text-sm flex items-center gap-2 border border-brave-500/40 shadow-lg transition-all hover:scale-[1.03]"
                  >
                    <Heart className="w-4 h-4 fill-sunshine-300 text-sunshine-300" />
                    <span>Donate & Sponsor Care</span>
                  </button>

                  <a
                    href="#autoimmune-resources"
                    className="px-5 py-3.5 rounded-2xl bg-white/10 hover:bg-white/20 text-white font-semibold text-sm border border-white/20 transition-all hover:scale-[1.03]"
                  >
                    Autoimmune Guides &darr;
                  </a>
                </div>
              </ScrollReveal>
            </div>

            {/* Right Flying Butterfly Mascot Badge */}
            <div className="md:col-span-4 flex justify-center md:justify-end">
              <ScrollReveal direction="zoom" delay={200}>
                <div className="relative p-8 rounded-3xl bg-white/10 backdrop-blur-md border border-white/20 shadow-2xl flex flex-col items-center text-center space-y-3 hover-lift">
                  <div className="w-24 h-24 flex items-center justify-center">
                    <LiveButterfly size="lg" variant="gold" flying={true} interactive={true} />
                  </div>
                  <div className="font-serif font-bold text-lg text-white">
                    Living Faith Over Flare
                  </div>
                  <p className="text-xs text-stone-300">
                    Symbol of transformation, courage, and renewed hope.
                  </p>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Mission, Vision, and Values */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <ScrollReveal direction="left" delay={100}>
            <div className="p-8 rounded-3xl bg-white border border-brave-100 shadow-sm space-y-3 hover-lift h-full">
              <div className="w-10 h-10 rounded-2xl bg-brave-50 text-brave-800 flex items-center justify-center font-bold">
                🎯
              </div>
              <h2 className="font-serif text-2xl font-bold text-stone-900">Our Mission</h2>
              <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                To provide faith-based encouragement, education, advocacy, and practical support to individuals and families experiencing chronic illness, hardship, and life's challenges while inspiring hope, resilience, and community.
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="right" delay={100}>
            <div className="p-8 rounded-3xl bg-white border border-brave-100 shadow-sm space-y-3 hover-lift h-full">
              <div className="w-10 h-10 rounded-2xl bg-sunshine-100 text-sunshine-800 flex items-center justify-center font-bold">
                🌟
              </div>
              <h2 className="font-serif text-2xl font-bold text-stone-900">Our Vision</h2>
              <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                A world where every individual—regardless of their circumstances or diagnosis—has access to hope, holistic support, and a caring community that empowers them to live bravely and boldly.
              </p>
            </div>
          </ScrollReveal>
        </div>

        {/* Founder's Story & Heart Card */}
        <ScrollReveal direction="up" delay={150}>
          <div className="bg-gradient-to-r from-brave-50/80 via-white to-sunshine-50/50 rounded-3xl p-6 sm:p-10 border border-brave-200 shadow-md flex flex-col md:flex-row items-center gap-8 hover-lift">
            <div className="relative w-36 h-36 sm:w-44 sm:h-44 rounded-2xl overflow-hidden shadow-lg border-2 border-white shrink-0 bg-stone-100">
              <img
                src="/chrislene-portrait.jpg"
                alt="Chrislene Terilus - Foundation Founder"
                className="w-full h-full object-cover object-top"
              />
            </div>
            <div className="space-y-3 text-center md:text-left flex-1">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brave-100 text-brave-800 text-[11px] font-bold uppercase tracking-wider">
                <span>From the Founder's Heart</span>
              </div>
              <h3 className="font-serif text-2xl font-bold text-stone-900">
                “No Autoimmune Warrior Should Ever Fight in Silence”
              </h3>
              <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                “Having lived through the uncertainty, isolation, and physical exhaustion of Crohn's flare-ups, I created the Brave Bold Foundation so patients and caregivers know they are never forgotten. Every Brave Box™, grant guide, and devotional we send out is packed with prayers and love.”
              </p>
              <div className="font-bold text-xs text-brave-900">
                — Chrislene Terilus, Founder & Crohn's Warrior
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* 3. Signature Foundation Programs */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <ScrollReveal direction="up" delay={50}>
          <div className="text-center max-w-3xl mx-auto space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-brave-800">
              Tangible Impact in Action
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-stone-900">
              Our Signature Programs
            </h2>
            <p className="text-xs sm:text-sm text-stone-600">
              Four pillars designed to meet patients and families right where the need is greatest.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {FOUNDATION_PROGRAMS.map((prog: FoundationProgram, index: number) => (
            <ScrollReveal key={prog.id} direction="up" delay={index * 150}>
              <div
                className="bg-white rounded-3xl overflow-hidden shadow-md border border-stone-200 hover:shadow-xl hover:border-brave-300 transition-all duration-300 flex flex-col justify-between hover-lift h-full"
              >
                <div className="p-6 sm:p-8 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="px-3 py-1 rounded-full bg-brave-50 text-brave-800 font-bold text-xs border border-brave-200">
                      {prog.name}
                    </span>
                    <Package className="w-5 h-5 text-brave-600" />
                  </div>

                  <h3 className="font-serif text-xl font-bold text-stone-900">
                    {prog.tagline}
                  </h3>

                  <p className="text-xs text-stone-600 leading-relaxed">
                    {prog.description}
                  </p>

                  <div className="space-y-2 pt-2 border-t border-stone-100">
                    <div className="text-[11px] font-bold text-stone-700 uppercase tracking-wider">
                      Program Includes:
                    </div>
                    <ul className="space-y-1.5 text-xs text-stone-600">
                      {prog.features.map((feat: string, i: number) => (
                        <li key={i} className="flex items-start gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-brave-600 mt-0.5 shrink-0" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="bg-stone-50 px-6 sm:px-8 py-4 border-t border-stone-100 flex items-center justify-between text-xs">
                  <span className="font-semibold text-brave-900">{prog.impactStat}</span>
                  {prog.id === 'brave-boxes' && (
                    <button
                      onClick={onOpenBraveBox}
                      className="font-bold text-sunshine-700 hover:text-sunshine-900 flex items-center gap-1 hover:underline"
                    >
                      <span>Request / Sponsor</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* 4. Interactive Autoimmune Knowledge Navigator */}
      <section id="autoimmune-resources" className="bg-brave-50/40 py-16 border-y border-brave-100 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <ScrollReveal direction="up" delay={50}>
            <div className="text-center max-w-3xl mx-auto space-y-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brave-100 text-brave-800 text-xs font-bold uppercase tracking-wider">
                <Shield className="w-3.5 h-3.5 text-brave-600" />
                <span>Vetted Health Navigator</span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-stone-900">
                Understanding Your Autoimmune Condition
              </h2>
              <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                Explore symptoms, clinical management facts, evidence-based coping tips, and leading patient networks for Crohn's, HS, IBS, and chronic illness.
              </p>
            </div>
          </ScrollReveal>

          {/* Condition Selector Tabs */}
          <div className="flex justify-center gap-2 flex-wrap">
            {AUTOIMMUNE_CONDITIONS.map((cond: AutoimmuneCondition) => (
              <button
                key={cond.id}
                onClick={() => setSelectedCondition(cond.id)}
                className={`px-5 py-3 rounded-2xl text-xs font-bold transition-all ${
                  selectedCondition === cond.id
                    ? 'bg-brave-800 text-white shadow-lg scale-105 border border-brave-700'
                    : 'bg-white text-stone-700 hover:bg-stone-50 border border-stone-200'
                }`}
              >
                {cond.name} {cond.acronym ? `(${cond.acronym})` : ''}
              </button>
            ))}
          </div>

          {/* Active Condition Detail Card */}
          <ScrollReveal direction="fade" delay={100}>
            <div className="bg-white rounded-3xl p-6 sm:p-10 shadow-xl border border-brave-100 space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
                <div className="md:col-span-8 space-y-4">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold px-3 py-1 rounded-full bg-brave-100 text-brave-800">
                      {activeCondition.acronym || 'Autoimmune Disorder'}
                    </span>
                    <h3 className="font-serif text-2xl sm:text-3xl font-bold text-stone-900">
                      {activeCondition.name}
                    </h3>
                  </div>

                  <p className="text-sm text-stone-700 leading-relaxed font-medium">
                    {activeCondition.summary}
                  </p>

                  {/* Common Symptoms */}
                  <div className="space-y-2 pt-2">
                    <h4 className="font-bold text-xs text-stone-900 uppercase tracking-wider flex items-center gap-1.5">
                      <AlertCircle className="w-4 h-4 text-sunshine-600" />
                      <span>Common Symptoms & Hallmarks</span>
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {activeCondition.symptoms.map((sym: string, i: number) => (
                        <div key={i} className="flex items-center gap-2 text-xs text-stone-700 bg-stone-50 p-2.5 rounded-xl border border-stone-100 hover:border-brave-200 transition-colors">
                          <span className="w-1.5 h-1.5 rounded-full bg-sunshine-500 shrink-0"></span>
                          <span>{sym}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Management Tips */}
                  <div className="space-y-2 pt-2">
                    <h4 className="font-bold text-xs text-stone-900 uppercase tracking-wider flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4 text-brave-600" />
                      <span>Lifestyle & Flare-Up Management Insights</span>
                    </h4>
                    <ul className="space-y-2 text-xs text-stone-600 pl-2">
                      {activeCondition.managementTips.map((tip: string, i: number) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="text-brave-700 font-bold">•</span>
                          <span>{tip}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Recommended Organizations & Help Centers */}
                <div className="md:col-span-4 bg-stone-50 rounded-2xl p-6 border border-stone-200/80 space-y-4">
                  <div className="text-xs font-bold text-stone-900 uppercase tracking-wider flex items-center gap-1.5">
                    <ExternalLink className="w-4 h-4 text-brave-700" />
                    <span>Vetted Patient Networks</span>
                  </div>
                  <div className="space-y-3">
                    {activeCondition.recommendedOrgs.map((org, i: number) => (
                      <div key={i} className="p-3 bg-white rounded-xl border border-stone-200/80 space-y-1 hover-lift">
                        <a
                          href={org.url}
                          target="_blank"
                          rel="noreferrer"
                          className="text-xs font-bold text-brave-800 hover:text-brave-950 flex items-center justify-between group"
                        >
                          <span>{org.name}</span>
                          <ExternalLink className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                        </a>
                        <p className="text-[11px] text-stone-500 leading-snug">{org.description}</p>
                      </div>
                    ))}
                  </div>

                  <div className="pt-2">
                    <button
                      onClick={onOpenBraveBox}
                      className="w-full py-2.5 rounded-xl bg-brave-800 hover:bg-brave-900 text-white font-bold text-xs text-center shadow transition-all hover:scale-102"
                    >
                      Request a Care Package
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 5. Medication Grants & Financial Assistance Directory */}
      <section id="financial-aid" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <ScrollReveal direction="up" delay={50}>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-stone-200 pb-5">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-brave-800">
                Prescription Copays & Advocacy
              </div>
              <h2 className="font-serif text-3xl font-bold text-stone-900 mt-1">
                Financial Assistance & Support Directory
              </h2>
              <p className="text-xs sm:text-sm text-stone-600 mt-1">
                Verified non-profit grant funds, patient assistance programs (PAPs), and free helplines.
              </p>
            </div>

            {/* Filter Pills */}
            <div className="flex gap-1.5 overflow-x-auto no-scrollbar">
              {[
                { label: 'All Resources', val: 'all' },
                { label: 'Financial Grants', val: 'financial' },
                { label: 'Helplines', val: 'support_group' },
                { label: 'Legal & Rights', val: 'advocacy' },
                { label: 'Clinical Trials', val: 'clinical_trial' }
              ].map(tab => (
                <button
                  key={tab.val}
                  onClick={() => setResourceFilter(tab.val)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors ${
                    resourceFilter === tab.val
                      ? 'bg-brave-900 text-white'
                      : 'bg-stone-100 hover:bg-stone-200 text-stone-700'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredResources.map((res: AssistanceResource, index: number) => (
            <ScrollReveal key={res.id} direction="up" delay={index * 80}>
              <div
                className="bg-white rounded-3xl p-6 shadow-sm border border-stone-200 hover:shadow-md hover:border-brave-300 transition-all flex flex-col justify-between space-y-4 hover-lift h-full"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-brave-50 text-brave-800 border border-brave-200">
                      {res.category.replace('_', ' ')}
                    </span>
                    {res.highlight && (
                      <span className="text-[10px] font-bold text-sunshine-700 bg-sunshine-50 px-2 py-0.5 rounded-full">
                        ★ Top Program
                      </span>
                    )}
                  </div>

                  <h3 className="font-serif text-base font-bold text-stone-900 leading-snug">
                    {res.title}
                  </h3>

                  <p className="text-xs text-stone-600 leading-relaxed">
                    {res.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {res.coverageTypes.map((cov: string, i: number) => (
                      <span key={i} className="text-[10px] px-2 py-0.5 rounded-md bg-stone-100 text-stone-600 font-medium">
                        {cov}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-stone-100 space-y-2">
                  {res.phone && (
                    <div className="flex items-center gap-1.5 text-xs text-stone-600 font-medium">
                      <Phone className="w-3.5 h-3.5 text-brave-600" />
                      <span>{res.phone}</span>
                    </div>
                  )}
                  <a
                    href={res.url}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full py-2.5 rounded-xl bg-stone-50 hover:bg-brave-900 hover:text-white text-stone-800 font-bold text-xs flex items-center justify-center gap-1.5 transition-colors border border-stone-200"
                  >
                    <span>Visit Program Website</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* 6. Flare-Up Care Kit & Hospital Bag Checklist */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6">
        <ScrollReveal direction="zoom" delay={100}>
          <div className="bg-white rounded-3xl p-6 sm:p-10 shadow-lg border border-stone-200 space-y-6 hover-lift">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-stone-100 pb-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-brave-700">
                  Warrior Practical Toolkit
                </span>
                <h3 className="font-serif text-2xl font-bold text-stone-900">
                  Hospital & Flare-Up Emergency Checklist
                </h3>
              </div>
              <span className="text-xs bg-brave-100 text-brave-800 font-bold px-3 py-1 rounded-full w-fit">
                Interactive Checklist
              </span>
            </div>

            <p className="text-xs sm:text-sm text-stone-600">
              Keep this packed or bookmarked so you and your loved ones have peace of mind when urgent hospital visits or flare-ups occur:
            </p>

            <div className="space-y-3">
              {[
                { id: 'item1', label: 'Up-to-date medication list, dosages, and prescribing doctors' },
                { id: 'item2', label: 'Health insurance card & pharmacy benefits card' },
                { id: 'item3', label: '10-foot extra-long phone charger cable for hospital bed reach' },
                { id: 'item4', label: 'Comfortable loose-fitting bamboo/cotton clothing & non-skid warm socks' },
                { id: 'item5', label: 'Hydration electrolyte packets & doctor-approved gentle snacks' },
                { id: 'item6', label: 'Non-adherent silicone wound dressings & gentle skin wipes' },
                { id: 'item7', label: 'Brave Bold guided reflection journal, devotional & favorite prayer' }
              ].map(item => (
                <div
                  key={item.id}
                  onClick={() => toggleChecklist(item.id)}
                  className={`p-3.5 rounded-2xl border flex items-center gap-3 cursor-pointer transition-all ${
                    checklist[item.id]
                      ? 'bg-brave-50/80 border-brave-300 text-brave-950 font-medium'
                      : 'bg-stone-50 border-stone-200 text-stone-700 hover:bg-stone-100'
                  }`}
                >
                  {checklist[item.id] ? (
                    <CheckSquare className="w-5 h-5 text-brave-600 shrink-0" />
                  ) : (
                    <Square className="w-5 h-5 text-stone-400 shrink-0" />
                  )}
                  <span className="text-xs sm:text-sm">{item.label}</span>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* 7. Partner / Church / Corporate Sponsor Application */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6">
        <ScrollReveal direction="up" delay={150}>
          <div className="bg-stone-900 text-white rounded-3xl p-8 sm:p-12 shadow-2xl border border-stone-800 space-y-6 relative overflow-hidden">
            <div className="max-w-2xl space-y-2">
              <span className="text-xs font-bold uppercase tracking-wider text-sunshine-400">
                Community & Corporate Collaboration
              </span>
              <h3 className="font-serif text-3xl font-bold text-white">
                Partner With the Brave Bold Foundation
              </h3>
              <p className="text-xs sm:text-sm text-stone-300 leading-relaxed">
                Whether your church wants to sponsor a Brave Box™ packing day, or your company wants to champion autoimmune awareness grants, we invite you to join hands with us.
              </p>
            </div>

            {partnerSubmitted ? (
              <div className="p-8 bg-brave-950/80 border border-brave-700 rounded-2xl text-center space-y-3">
                <CheckCircle2 className="w-12 h-12 text-brave-400 mx-auto" />
                <h4 className="font-serif text-xl font-bold text-white">Partnership Inquiry Received</h4>
                <p className="text-xs text-stone-300 max-w-md mx-auto">
                  Thank you for your heart to serve! Our foundation outreach coordinator will connect with you within 48 business hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handlePartnerSubmit} className="space-y-4 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-semibold text-stone-300 mb-1">Partnership Type *</label>
                    <select
                      value={partnerType}
                      onChange={e => setPartnerType(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-stone-950 border border-stone-700 text-white focus:outline-none focus:ring-2 focus:ring-sunshine-500"
                    >
                      <option value="Church Partnership">Church & Ministry Partnership</option>
                      <option value="Corporate Sponsor">Corporate / Business Sponsor</option>
                      <option value="Hospital & Clinic Outreach">Hospital / Clinic Distribution</option>
                      <option value="Volunteer Packing Ambassador">Volunteer Packing Ambassador</option>
                    </select>
                  </div>
                  <div>
                    <label className="block font-semibold text-stone-300 mb-1">Contact Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="Your Full Name"
                      value={partnerName}
                      onChange={e => setPartnerName(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-stone-950 border border-stone-700 text-white focus:outline-none focus:ring-2 focus:ring-sunshine-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block font-semibold text-stone-300 mb-1">Organization / Church Name</label>
                    <input
                      type="text"
                      placeholder="e.g. Grace Fellowship Church"
                      value={partnerOrg}
                      onChange={e => setPartnerOrg(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-stone-950 border border-stone-700 text-white focus:outline-none focus:ring-2 focus:ring-sunshine-500"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-stone-300 mb-1">Email Address *</label>
                    <input
                      type="email"
                      required
                      placeholder="name@organization.com"
                      value={partnerEmail}
                      onChange={e => setPartnerEmail(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-stone-950 border border-stone-700 text-white focus:outline-none focus:ring-2 focus:ring-sunshine-500"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-stone-300 mb-1">Phone Number</label>
                    <input
                      type="tel"
                      placeholder="(555) 000-0000"
                      value={partnerPhone}
                      onChange={e => setPartnerPhone(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-stone-950 border border-stone-700 text-white focus:outline-none focus:ring-2 focus:ring-sunshine-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-semibold text-stone-300 mb-1">
                    How would you like to collaborate with us? *
                  </label>
                  <textarea
                    rows={3}
                    required
                    placeholder="Tell us about your team, event goals, or how you wish to sponsor Brave Boxes..."
                    value={partnerMessage}
                    onChange={e => setPartnerMessage(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-stone-950 border border-stone-700 text-white focus:outline-none focus:ring-2 focus:ring-sunshine-500"
                  />
                </div>

                <button
                  type="submit"
                  className="px-8 py-3.5 bg-gradient-to-r from-sunshine-500 to-sunshine-600 hover:from-sunshine-400 hover:to-sunshine-500 text-stone-950 font-bold text-xs uppercase tracking-wider rounded-xl shadow-lg transition-all hover:scale-102"
                >
                  Submit Partnership Inquiry
                </button>
              </form>
            )}
          </div>
        </ScrollReveal>
      </section>
    </div>
  );
};
