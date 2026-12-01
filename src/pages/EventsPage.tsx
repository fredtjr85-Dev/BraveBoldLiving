import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { INITIAL_EVENTS } from '../data/events';
import { EventItem } from '../types';
import { LiveButterfly } from '../components/common/LiveButterfly';
import { ScrollReveal } from '../components/common/ScrollReveal';
import { AmbientFloatingButterflies } from '../components/common/AmbientFloatingButterflies';
import {
  Calendar,
  Clock,
  MapPin,
  Users,
  CheckCircle2,
  X,
  Send,
  Video,
  ArrowRight,
  Sparkles
} from 'lucide-react';

export const EventsPage: React.FC = () => {
  const { submitInquiry, showToast } = useStore();
  const [selectedEvent, setSelectedEvent] = useState<EventItem | null>(null);
  const [rsvpName, setRsvpName] = useState('');
  const [rsvpEmail, setRsvpEmail] = useState('');
  const [rsvpPhone, setRsvpPhone] = useState('');
  const [rsvpSubmitted, setRsvpSubmitted] = useState(false);

  const handleRsvpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedEvent) return;

    submitInquiry({
      name: rsvpName,
      email: rsvpEmail,
      phone: rsvpPhone,
      subject: `Event RSVP: ${selectedEvent.title}`,
      category: 'general',
      message: `RSVP Registration for event on ${selectedEvent.date} (${selectedEvent.location}).`
    });

    setRsvpSubmitted(true);
    showToast(`RSVP confirmed for ${selectedEvent.title}!`, 'success');
  };

  return (
    <div className="space-y-16 pb-24 overflow-hidden">
      {/* 1. Hero Header */}
      <section className="hero-gradient py-16 lg:py-24 border-b border-brave-100 relative">
        <AmbientFloatingButterflies count={2} />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <ScrollReveal direction="up" delay={50}>
                <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-brave-100 text-brave-900 text-xs font-semibold uppercase tracking-wider border border-brave-300/60 shadow-sm">
                  <Calendar className="w-3.5 h-3.5 text-brave-700" />
                  <span>Community & Gatherings</span>
                </div>
              </ScrollReveal>

              <ScrollReveal direction="up" delay={150}>
                <h1 className="font-serif text-4xl sm:text-5xl font-bold text-stone-900 tracking-tight">
                  Upcoming Events & Workshops
                </h1>
              </ScrollReveal>

              <ScrollReveal direction="up" delay={250}>
                <p className="text-sm sm:text-base text-stone-700 leading-relaxed">
                  Virtual autoimmune support circles, community care package packing days, and in-person leadership masterclasses. Connect with our community!
                </p>
              </ScrollReveal>
            </div>

            {/* Speaking Spotlight in Header */}
            <div className="lg:col-span-4">
              <ScrollReveal direction="zoom" delay={200}>
                <div className="bg-white rounded-3xl p-4 shadow-xl border border-brave-100 flex items-center gap-4 hover-lift">
                  <img
                    src="/chrislene-speaking.jpg"
                    alt="Chrislene Terilus Speaking"
                    className="w-20 h-24 rounded-2xl object-cover object-top shadow-md shrink-0"
                  />
                  <div className="space-y-1 text-xs">
                    <span className="text-[10px] font-bold text-sunshine-600 uppercase">Featured Keynote</span>
                    <h4 className="font-serif font-bold text-stone-900 leading-tight">Chrislene Terilus</h4>
                    <p className="text-[11px] text-stone-500 line-clamp-2">Host of Faith Over Flare™ & Community Leader</p>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Events Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {INITIAL_EVENTS.map((event: EventItem, index: number) => (
            <ScrollReveal key={event.id} direction="up" delay={index * 120}>
              <div
                className="bg-white rounded-3xl p-6 sm:p-8 shadow-md border border-stone-200 hover:shadow-xl hover:border-brave-300 transition-all duration-300 flex flex-col justify-between space-y-6 hover-lift h-full"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-brave-50 text-brave-800 border border-brave-200">
                      {event.category}
                    </span>
                    <div className="flex items-center gap-1 text-xs font-bold text-stone-500">
                      <Users className="w-3.5 h-3.5" />
                      <span>{event.attendeesCount > 0 ? `${event.attendeesCount} Registered` : 'Community gathering'}</span>
                    </div>
                  </div>

                  <div>
                    <h3 className="font-serif text-xl font-bold text-stone-900 leading-snug">
                      {event.title}
                    </h3>
                    <div className="text-xs text-sunshine-700 font-semibold mt-1">
                      Speaker: {event.speaker}
                    </div>
                  </div>

                  <div className="space-y-2 text-xs text-stone-600 bg-stone-50 p-4 rounded-2xl border border-stone-100">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-brave-600 shrink-0" />
                      <span className="font-semibold text-stone-800">{event.date}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-brave-600 shrink-0" />
                      <span>{event.time}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      {event.isVirtual ? (
                        <Video className="w-4 h-4 text-brave-600 shrink-0" />
                      ) : (
                        <MapPin className="w-4 h-4 text-rose-600 shrink-0" />
                      )}
                      <span>{event.location}</span>
                    </div>
                  </div>

                  <p className="text-xs text-stone-600 leading-relaxed">
                    {event.description}
                  </p>
                </div>

                <button
                  onClick={() => {
                    setSelectedEvent(event);
                    setRsvpSubmitted(false);
                  }}
                  className="w-full py-3 rounded-xl bg-brave-700 hover:bg-brave-800 text-white text-xs font-bold flex items-center justify-center gap-1.5 shadow transition-all hover:scale-103 active:scale-95"
                >
                  <span>Reserve Free Spot / RSVP</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* 3. RSVP Modal */}
      {selectedEvent && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-stone-900/70 backdrop-blur-sm"
            onClick={() => setSelectedEvent(null)}
          />

          <div className="relative bg-white rounded-3xl shadow-2xl max-w-md w-full p-6 sm:p-8 overflow-hidden z-10 animate-in zoom-in-95 duration-200">
            <button
              onClick={() => setSelectedEvent(null)}
              className="absolute top-5 right-5 p-2 rounded-full text-stone-400 hover:text-stone-700 hover:bg-stone-100 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {rsvpSubmitted ? (
              <div className="text-center py-6 space-y-4">
                <div className="w-16 h-16 bg-brave-50 text-brave-600 rounded-full flex items-center justify-center mx-auto shadow-inner">
                  <CheckCircle2 className="w-10 h-10 text-brave-700" />
                </div>
                <h3 className="font-serif text-2xl font-bold text-stone-900">
                  You're On The Guestlist!
                </h3>
                <p className="text-xs text-stone-600 max-w-xs mx-auto leading-relaxed">
                  We look forward to seeing you at <strong>{selectedEvent.title}</strong>. Link and details sent to <strong>{rsvpEmail}</strong>.
                </p>
                <button
                  onClick={() => setSelectedEvent(null)}
                  className="px-6 py-2.5 bg-stone-900 text-white rounded-xl text-xs font-bold hover:bg-stone-800 transition-colors"
                >
                  Close
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-brave-100 text-brave-700 flex items-center justify-center font-bold">
                    <Calendar className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-serif font-bold text-xl text-stone-900">
                      RSVP Registration
                    </h3>
                    <p className="text-xs text-stone-500">{selectedEvent.title}</p>
                  </div>
                </div>

                <form onSubmit={handleRsvpSubmit} className="space-y-3 text-xs">
                  <div>
                    <label className="block font-semibold text-stone-700 mb-1">Your Full Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Maya Lin"
                      value={rsvpName}
                      onChange={e => setRsvpName(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 focus:ring-2 focus:ring-brave-400 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block font-semibold text-stone-700 mb-1">Email Address *</label>
                    <input
                      type="email"
                      required
                      placeholder="maya@example.com"
                      value={rsvpEmail}
                      onChange={e => setRsvpEmail(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 focus:ring-2 focus:ring-brave-400 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block font-semibold text-stone-700 mb-1">Phone Number</label>
                    <input
                      type="tel"
                      placeholder="(555) 000-0000"
                      value={rsvpPhone}
                      onChange={e => setRsvpPhone(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 focus:ring-2 focus:ring-brave-400 focus:outline-none"
                    />
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="w-full py-3 bg-brave-700 hover:bg-brave-800 text-white font-bold text-xs uppercase tracking-wider rounded-xl shadow transition-all hover:scale-102 flex items-center justify-center gap-2"
                    >
                      <Send className="w-4 h-4" />
                      <span>Confirm Free Registration</span>
                    </button>
                  </div>
                </form>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
