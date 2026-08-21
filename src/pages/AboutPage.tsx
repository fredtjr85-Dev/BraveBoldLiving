import React from 'react';
import { Link } from 'react-router-dom';
import {
  Heart,
  Shield,
  Package,
  Calendar,
  Sparkles,
  CheckCircle2,
  Quote,
  ArrowRight,
  Award,
  BookOpen,
  Mic,
  Users,
  Compass
} from 'lucide-react';
import { LiveButterfly } from '../components/common/LiveButterfly';
import { ScrollReveal } from '../components/common/ScrollReveal';
import { AmbientFloatingButterflies } from '../components/common/AmbientFloatingButterflies';

export const AboutPage: React.FC<{
  onOpenBraveBox?: () => void;
  onOpenDonate?: () => void;
}> = ({ onOpenBraveBox, onOpenDonate }) => {
  return (
    <div className="space-y-20 pb-24 overflow-hidden">
      {/* 1. Hero Header with Real Portrait Photo */}
      <section className="hero-gradient py-16 lg:py-24 relative overflow-hidden border-b border-brave-100">
        <AmbientFloatingButterflies count={2} />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="md:col-span-7 space-y-6">
              <ScrollReveal direction="up" delay={50}>
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brave-100/80 text-brave-900 text-xs font-semibold uppercase tracking-wider border border-brave-300/60 shadow-sm">
                  <Sparkles className="w-3.5 h-3.5 text-sunshine-600" />
                  <span>The Heart & Story Behind The Mission</span>
                </div>
              </ScrollReveal>

              <ScrollReveal direction="up" delay={150}>
                <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-brave-950 leading-[1.15]">
                  Meet Chrislene Terilus
                </h1>
              </ScrollReveal>

              <ScrollReveal direction="up" delay={250}>
                <p className="text-base sm:text-xl text-brave-900 leading-relaxed font-serif italic">
                  “Wife, mother, entrepreneur, Crohn’s warrior, and faith leader—turning personal battle into public blessing.”
                </p>
              </ScrollReveal>

              <ScrollReveal direction="up" delay={350}>
                <p className="text-sm sm:text-base text-stone-700 leading-relaxed">
                  Chrislene is the visionary founder behind <strong>Brave Bold Living</strong> and the <strong>Brave Bold Foundation</strong>. Diagnosed with Crohn's disease, she understands intimately what it means to wrestle with chronic pain, fatigue, and uncertainty—yet choose boldness, grace, and relentless faith each morning.
                </p>
              </ScrollReveal>

              <ScrollReveal direction="up" delay={450}>
                <div className="flex flex-wrap gap-3 pt-2">
                  <Link
                    to="/foundation"
                    className="px-6 py-3.5 rounded-2xl bg-gradient-to-r from-brave-700 to-brave-800 hover:from-brave-800 hover:to-brave-900 text-white font-bold text-xs uppercase tracking-wider shadow-lg shadow-brave-700/20 transition-all hover:scale-[1.03]"
                  >
                    Brave Bold Foundation
                  </Link>
                  <Link
                    to="/blog"
                    className="px-6 py-3.5 rounded-2xl bg-white hover:bg-stone-50 text-stone-900 font-bold text-xs uppercase tracking-wider border border-stone-200 shadow-sm transition-all hover:border-brave-300"
                  >
                    Read Chrislene’s Journal
                  </Link>
                </div>
              </ScrollReveal>
            </div>

            {/* Real Portrait Card */}
            <div className="md:col-span-5 relative">
              <ScrollReveal direction="zoom" delay={200}>
                <div className="relative mx-auto max-w-md">
                  <div className="absolute -inset-2 rounded-3xl bg-gradient-to-tr from-brave-600 via-sunshine-400 to-brave-400 opacity-30 blur-xl"></div>
                  <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white aspect-[4/5] bg-stone-100 group">
                    <img
                      src="/chrislene-portrait.jpg"
                      alt="Chrislene Terilus - Founder of Brave Bold Living"
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-md p-4 rounded-2xl border border-white/60 shadow-lg flex items-center justify-between">
                      <div>
                        <div className="font-serif font-bold text-sm text-stone-900">Chrislene Terilus</div>
                        <div className="text-[11px] text-brave-700 font-semibold">Founder, Author & Non-Profit Leader</div>
                      </div>
                      <div className="w-8 h-8 flex items-center justify-center">
                        <LiveButterfly size="sm" variant="teal" flying={true} />
                      </div>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Personal Story & Journey */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6">
        <ScrollReveal direction="up" delay={100}>
          <div className="bg-white rounded-3xl p-8 sm:p-12 shadow-sm border border-stone-200 space-y-6 hover-lift">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brave-700">
              <BookOpen className="w-4 h-4" />
              <span>The Journey From Pain to Purpose</span>
            </div>

            <h2 className="font-serif text-3xl font-bold text-stone-900 leading-snug">
              When Quiet Strength Roars: How Brave Bold Living Was Born
            </h2>

            <div className="space-y-4 text-xs sm:text-sm text-stone-700 leading-relaxed">
              <p>
                For years, chronic illness tried to dictate the boundaries of Chrislene’s life. Hospital stays, restrictive flare-ups, and the silent grief of cancelled plans could have easily silenced her dreams.
              </p>
              <p>
                Instead, sitting in hospital rooms with her Bible open, she discovered a divine truth: <em>courage isn't the absence of symptoms—it's the presence of God's unshakable peace in the midst of them.</em>
              </p>
              <p>
                That revelation became the catalyst for <strong>Brave Bold Living</strong>—a lifestyle brand, supportive community, and non-profit foundation reminding men, women, and mothers that they were <strong>Born to Fly 🦋</strong>.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-brave-50/70 border border-brave-200/80 font-serif italic text-base sm:text-lg text-brave-950 flex gap-4 items-start">
              <Quote className="w-8 h-8 text-brave-600 shrink-0 mt-1" />
              <div>
                “God didn’t promise the storm wouldn’t come, but He promised that when you pass through the waters, He will be with you. You are still standing.”
                <div className="font-sans font-bold text-xs text-brave-800 not-italic mt-2">— Chrislene Terilus</div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* 3. Featured Speaking & Community Voice Spotlight with Podium Photo */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal direction="up" delay={100}>
          <div className="bg-gradient-to-br from-brave-950 via-brave-900 to-brave-950 text-white rounded-3xl p-8 sm:p-12 lg:p-16 shadow-2xl border border-brave-800 relative overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-10 items-center relative z-10">
              {/* Speaking Photo */}
              <div className="md:col-span-5">
                <div className="relative rounded-2xl overflow-hidden shadow-2xl border-2 border-white/20 aspect-[3/4] bg-stone-900 group">
                  <img
                    src="/chrislene-speaking.jpg"
                    alt="Chrislene Terilus speaking at podium on faith, autoimmune health and resilience"
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brave-950/80 via-transparent to-transparent"></div>
                  <div className="absolute bottom-4 left-4 right-4 text-xs bg-brave-950/80 backdrop-blur-md p-3 rounded-xl border border-white/20">
                    <span className="font-bold text-sunshine-300 flex items-center gap-1.5">
                      <Mic className="w-3.5 h-3.5" /> Keynote Speaker & Advocate
                    </span>
                    <p className="text-stone-300 text-[11px] mt-0.5">
                      Sharing messages of faith over flare, patient advocacy, and leadership.
                    </p>
                  </div>
                </div>
              </div>

              {/* Speaking & Impact Content */}
              <div className="md:col-span-7 space-y-6">
                <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-brave-500/20 text-sunshine-300 text-xs font-bold uppercase tracking-wider border border-brave-400/30">
                  <Mic className="w-4 h-4 text-sunshine-400" />
                  <span>Keynote Speaker & Community Voice</span>
                </div>

                <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white tracking-tight leading-tight">
                  Speaking With Heart, Truth & Conviction
                </h2>

                <p className="text-stone-200 text-sm sm:text-base leading-relaxed">
                  Whether addressing church congregations, corporate wellness conferences, women's retreats, or hospital patient symposiums, Chrislene brings an authentic, deeply moving message of hope and fortitude.
                </p>

                <div className="space-y-3 pt-2">
                  <div className="flex items-start gap-3 text-xs sm:text-sm text-stone-200">
                    <CheckCircle2 className="w-4 h-4 text-sunshine-400 mt-0.5 shrink-0" />
                    <span><strong>Faith Over Flare™:</strong> Thriving emotionally and spiritually with autoimmune conditions.</span>
                  </div>
                  <div className="flex items-start gap-3 text-xs sm:text-sm text-stone-200">
                    <CheckCircle2 className="w-4 h-4 text-sunshine-400 mt-0.5 shrink-0" />
                    <span><strong>When Quiet Strength Roars:</strong> Embracing introverted poise and resilient leadership.</span>
                  </div>
                  <div className="flex items-start gap-3 text-xs sm:text-sm text-stone-200">
                    <CheckCircle2 className="w-4 h-4 text-sunshine-400 mt-0.5 shrink-0" />
                    <span><strong>The Power of the Mother’s Touch:</strong> Building generational legacy through love.</span>
                  </div>
                </div>

                <div className="pt-4 flex flex-wrap gap-3">
                  <Link
                    to="/contact"
                    className="px-6 py-3.5 rounded-2xl bg-gradient-to-r from-sunshine-400 to-sunshine-500 hover:from-sunshine-300 hover:to-sunshine-400 text-stone-950 font-bold text-xs uppercase tracking-wider shadow-lg shadow-sunshine-500/25 transition-all hover:scale-[1.03]"
                  >
                    Inquire for Speaking Engagements
                  </Link>
                  <Link
                    to="/events"
                    className="px-6 py-3.5 rounded-2xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs uppercase tracking-wider border border-white/20 transition-all hover:scale-[1.03]"
                  >
                    Upcoming Appearances &rarr;
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* 4. Four Core Pillars / Business Ventures */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <ScrollReveal direction="up" delay={50}>
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-brave-700">
              A Multi-Faceted Calling
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-stone-900">
              Chrislene's Ventures & Pillars
            </h2>
            <p className="text-xs sm:text-sm text-stone-600">
              Transforming communities through luxury event design, certified health education, and non-profit support.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {[
            {
              title: "The Brave Bold Foundation 501(c)(3)",
              tag: "Non-Profit Arm",
              desc: "Providing Brave Boxes™ care packages, autoimmune education (Crohn's, HS, IBS), and grant assistance for patients and families.",
              icon: "🛡️",
              link: "/foundation"
            },
            {
              title: "Terilco Events & Design",
              tag: "Luxury Event Planning",
              desc: "Creating timeless, bespoke galas, weddings, and executive milestone celebrations with precision hospitality and exquisite aesthetics.",
              icon: "✨",
              link: "/services"
            },
            {
              title: "Etiquette & Empowerment Masterclasses",
              tag: "Life & Leadership Skills",
              desc: "Instruction in modern etiquette, dining protocol, professional poise, and gracious communication for youth and aspiring professionals.",
              icon: "👑",
              link: "/services"
            },
            {
              title: "CPR / BLS & Health Safety Instruction",
              tag: "Certified Life-Saving Training",
              desc: "Hands-on, accredited CPR, AED, BLS, and Bloodborne Pathogens certification for healthcare workers, childcare teams, and churches.",
              icon: "❤️",
              link: "/services"
            }
          ].map((item, idx) => (
            <ScrollReveal key={idx} direction="up" delay={idx * 120}>
              <div
                className="bg-white rounded-3xl p-8 shadow-sm border border-stone-200 hover:shadow-xl hover:border-brave-300 transition-all flex flex-col justify-between space-y-4 hover-lift h-full"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-2xl">{item.icon}</span>
                    <span className="text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-brave-50 text-brave-800 border border-brave-200">
                      {item.tag}
                    </span>
                  </div>

                  <h3 className="font-serif text-2xl font-bold text-stone-900">
                    {item.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                <div className="pt-4 border-t border-stone-100">
                  <Link
                    to={item.link}
                    className="text-xs font-bold text-brave-700 hover:text-brave-900 flex items-center gap-1.5"
                  >
                    <span>Learn More</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* 5. Call to Action Banner */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6">
        <ScrollReveal direction="zoom" delay={100}>
          <div className="foundation-gradient text-white rounded-3xl p-8 sm:p-12 shadow-2xl border border-brave-700/50 flex flex-col md:flex-row md:items-center justify-between gap-6 hover-lift relative overflow-hidden">
            <div className="space-y-2">
              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white">
                Walk This Brave Journey With Us
              </h3>
              <p className="text-xs sm:text-sm text-stone-300 max-w-md leading-relaxed">
                Whether you need prayer, care packages, or event expertise, Chrislene and her team are here to serve.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                onClick={onOpenBraveBox}
                className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-sunshine-400 to-sunshine-500 hover:from-sunshine-300 hover:to-sunshine-400 text-stone-950 font-bold text-xs uppercase tracking-wider shadow transition-all hover:scale-103"
              >
                Request a Brave Box™
              </button>
              <Link
                to="/contact"
                className="px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs uppercase tracking-wider border border-white/20 transition-all hover:scale-103"
              >
                Send a Message
              </Link>
            </div>
          </div>
        </ScrollReveal>
      </section>
    </div>
  );
};
