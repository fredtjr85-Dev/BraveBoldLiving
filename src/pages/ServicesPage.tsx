import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { INITIAL_SERVICES } from '../data/services';
import { ServiceItem } from '../types';
import { LiveButterfly } from '../components/common/LiveButterfly';
import { ScrollReveal } from '../components/common/ScrollReveal';
import { AmbientFloatingButterflies } from '../components/common/AmbientFloatingButterflies';
import {
  Calendar,
  Clock,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  X
} from 'lucide-react';

export const ServicesPage: React.FC = () => {
  const { createBooking } = useStore();
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

  // Booking Form State
  const [clientName, setClientName] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [date, setDate] = useState('');
  const [timeSlot, setTimeSlot] = useState('11:00 AM EST');
  const [notes, setNotes] = useState('');
  const [bookingConfirmed, setBookingConfirmed] = useState(false);

  const handleOpenBooking = (srv: ServiceItem) => {
    setSelectedService(srv);
    setBookingConfirmed(false);
    setIsBookingModalOpen(true);
  };

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedService) return;

    createBooking({
      serviceId: selectedService.id,
      serviceTitle: selectedService.title,
      clientName,
      clientEmail,
      clientPhone,
      date,
      timeSlot,
      notes: notes || undefined
    });

    setBookingConfirmed(true);
  };

  return (
    <div className="space-y-16 pb-24 overflow-hidden">
      {/* 1. Hero Header */}
      <section className="hero-gradient py-16 lg:py-24 border-b border-brave-100 relative">
        <AmbientFloatingButterflies count={2} />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl space-y-4">
            <ScrollReveal direction="up" delay={50}>
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-brave-100 text-brave-900 text-xs font-semibold uppercase tracking-wider border border-brave-300/60 shadow-sm">
                <Sparkles className="w-3.5 h-3.5 text-sunshine-600" />
                <span>Excellence & Empowerment</span>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="up" delay={150}>
              <h1 className="font-serif text-4xl sm:text-5xl font-bold text-stone-900 tracking-tight">
                Our Professional Services & Courses
              </h1>
            </ScrollReveal>

            <ScrollReveal direction="up" delay={250}>
              <p className="text-sm sm:text-base text-stone-700 leading-relaxed">
                Tailored event design, modern etiquette mastery, certified CPR/BLS life-saving instruction, and compassionate family concierge care.
              </p>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 2. Services Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {INITIAL_SERVICES.map((srv: ServiceItem, index: number) => (
            <ScrollReveal key={srv.id} direction="up" delay={index * 150}>
              <div
                className="bg-white rounded-3xl overflow-hidden shadow-md border border-stone-200 hover:shadow-xl hover:border-brave-300 transition-all duration-300 flex flex-col justify-between hover-lift h-full"
              >
                <div className="aspect-[16/9] overflow-hidden bg-stone-100">
                  <img
                    src={srv.image}
                    alt={srv.title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>

                <div className="p-6 sm:p-8 space-y-4 flex-1 flex flex-col justify-between">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-brave-700 uppercase tracking-wider bg-brave-50 px-3 py-1 rounded-full border border-brave-200">
                        {srv.category}
                      </span>
                      <span className="text-stone-500 font-medium flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" /> {srv.duration}
                      </span>
                    </div>

                    <h3 className="font-serif text-2xl font-bold text-stone-900 leading-snug">
                      {srv.title}
                    </h3>

                    <div className="text-xs font-semibold text-sunshine-700">
                      {srv.subTitle}
                    </div>

                    <p className="text-xs text-stone-600 leading-relaxed">
                      {srv.description}
                    </p>

                    <div className="space-y-1.5 pt-2 border-t border-stone-100">
                      <div className="text-[11px] font-bold text-stone-700 uppercase tracking-wider">
                        Key Highlights:
                      </div>
                      {srv.features.map((feat: string, i: number) => (
                        <div key={i} className="flex items-start gap-2 text-xs text-stone-600">
                          <CheckCircle2 className="w-3.5 h-3.5 text-brave-600 mt-0.5 shrink-0" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-stone-100 flex items-center justify-between">
                    <div className="text-xs font-bold text-stone-800">
                      {srv.priceText}
                    </div>
                    <button
                      onClick={() => handleOpenBooking(srv)}
                      className="px-5 py-2.5 rounded-xl bg-brave-700 hover:bg-brave-800 text-white text-xs font-bold flex items-center gap-1.5 shadow transition-all hover:scale-105 active:scale-95"
                    >
                      <span>Schedule / Book</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* 3. Booking Modal */}
      {isBookingModalOpen && selectedService && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-stone-900/70 backdrop-blur-sm"
            onClick={() => setIsBookingModalOpen(false)}
          />

          <div className="relative bg-white rounded-3xl shadow-2xl max-w-lg w-full p-6 sm:p-8 overflow-hidden z-10 animate-in zoom-in-95 duration-200">
            <button
              onClick={() => setIsBookingModalOpen(false)}
              className="absolute top-5 right-5 p-2 rounded-full text-stone-400 hover:text-stone-700 hover:bg-stone-100 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {bookingConfirmed ? (
              <div className="text-center py-8 space-y-4">
                <div className="w-16 h-16 bg-brave-50 text-brave-600 rounded-full flex items-center justify-center mx-auto shadow-inner">
                  <CheckCircle2 className="w-10 h-10 text-brave-700" />
                </div>
                <h3 className="font-serif text-2xl font-bold text-stone-900">
                  Appointment Confirmed!
                </h3>
                <p className="text-xs text-stone-600 max-w-sm mx-auto leading-relaxed">
                  Your appointment for <strong>{selectedService.title}</strong> has been scheduled for <strong>{date}</strong> at <strong>{timeSlot}</strong>.
                </p>
                <div className="p-4 bg-stone-50 rounded-2xl border border-stone-200 text-xs text-stone-700">
                  A confirmation email and calendar invitation has been sent to <strong>{clientEmail}</strong>.
                </div>
                <button
                  onClick={() => setIsBookingModalOpen(false)}
                  className="px-6 py-2.5 bg-brave-900 text-white rounded-xl text-xs font-bold hover:bg-brave-950 transition-colors"
                >
                  Done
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
                      Book Consultation / Session
                    </h3>
                    <p className="text-xs text-stone-500">{selectedService.title}</p>
                  </div>
                </div>

                <form onSubmit={handleBookingSubmit} className="space-y-3 text-xs">
                  <div>
                    <label className="block font-semibold text-stone-700 mb-1">Your Full Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Danielle Moreau"
                      value={clientName}
                      onChange={e => setClientName(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 focus:ring-2 focus:ring-brave-400 focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block font-semibold text-stone-700 mb-1">Email Address *</label>
                      <input
                        type="email"
                        required
                        placeholder="danielle@example.com"
                        value={clientEmail}
                        onChange={e => setClientEmail(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 focus:ring-2 focus:ring-brave-400 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block font-semibold text-stone-700 mb-1">Phone Number *</label>
                      <input
                        type="tel"
                        required
                        placeholder="(555) 000-0000"
                        value={clientPhone}
                        onChange={e => setClientPhone(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 focus:ring-2 focus:ring-brave-400 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block font-semibold text-stone-700 mb-1">Preferred Date *</label>
                      <input
                        type="date"
                        required
                        value={date}
                        onChange={e => setDate(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 focus:ring-2 focus:ring-brave-400 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block font-semibold text-stone-700 mb-1">Time Slot *</label>
                      <select
                        value={timeSlot}
                        onChange={e => setTimeSlot(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white focus:ring-2 focus:ring-brave-400 focus:outline-none"
                      >
                        <option value="10:00 AM EST">10:00 AM EST</option>
                        <option value="11:30 AM EST">11:30 AM EST</option>
                        <option value="2:00 PM EST">2:00 PM EST</option>
                        <option value="3:30 PM EST">3:30 PM EST</option>
                        <option value="5:00 PM EST">5:00 PM EST</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block font-semibold text-stone-700 mb-1">
                      Event or Consulting Objectives / Notes
                    </label>
                    <textarea
                      rows={2}
                      placeholder="Share details about your upcoming event, coaching goals, or group training needs..."
                      value={notes}
                      onChange={e => setNotes(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 focus:ring-2 focus:ring-brave-400 focus:outline-none"
                    />
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="w-full py-3 bg-brave-700 hover:bg-brave-800 text-white font-bold text-xs uppercase tracking-wider rounded-xl shadow transition-all hover:scale-102 flex items-center justify-center gap-2"
                    >
                      <Calendar className="w-4 h-4" />
                      <span>Confirm & Schedule Consultation</span>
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
