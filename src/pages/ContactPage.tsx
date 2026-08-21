import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { LiveButterfly } from '../components/common/LiveButterfly';
import { ScrollReveal } from '../components/common/ScrollReveal';
import { AmbientFloatingButterflies } from '../components/common/AmbientFloatingButterflies';
import { Mail, Phone, MapPin, Send, CheckCircle2, Sparkles, Shield, Heart } from 'lucide-react';

export const ContactPage: React.FC = () => {
  const { submitInquiry } = useStore();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [category, setCategory] = useState<'general' | 'foundation' | 'event_planning' | 'coaching' | 'speaking' | 'volunteer' | 'partnership'>('general');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submitInquiry({
      name,
      email,
      phone: phone || undefined,
      category,
      subject: subject || 'General Website Inquiry',
      message
    });
    setSubmitted(true);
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
                <Mail className="w-3.5 h-3.5 text-brave-700" />
                <span>Get In Touch</span>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="up" delay={150}>
              <h1 className="font-serif text-4xl sm:text-5xl font-bold text-stone-900 tracking-tight">
                Let’s Connect & Walk Together
              </h1>
            </ScrollReveal>

            <ScrollReveal direction="up" delay={250}>
              <p className="text-sm sm:text-base text-stone-700 leading-relaxed">
                Whether you are looking to book an event, inquire about our non-profit foundation, or simply need prayer and encouragement, our door is always open.
              </p>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 2. Main Contact Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Direct Info & Social */}
          <div className="md:col-span-5 space-y-6">
            <ScrollReveal direction="left" delay={100}>
              <div className="bg-white rounded-3xl p-8 shadow-md border border-stone-200 space-y-6 hover-lift">
                <h3 className="font-serif text-2xl font-bold text-stone-900">
                  Direct Contact
                </h3>

                <div className="space-y-4 text-xs sm:text-sm">
                  <div className="flex items-start gap-4 p-4 rounded-2xl bg-stone-50 border border-stone-100 hover:border-brave-200 transition-colors">
                    <div className="w-10 h-10 rounded-xl bg-brave-100 text-brave-700 flex items-center justify-center shrink-0">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="font-bold text-stone-900">Phone & SMS</div>
                      <a href="tel:6463198847" className="text-brave-700 font-semibold hover:underline">
                        646-319-8847
                      </a>
                      <div className="text-[11px] text-stone-500 mt-0.5">Mon–Fri, 9am–6pm EST</div>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 p-4 rounded-2xl bg-stone-50 border border-stone-100 hover:border-brave-200 transition-colors">
                    <div className="w-10 h-10 rounded-xl bg-brave-100 text-brave-700 flex items-center justify-center shrink-0">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="font-bold text-stone-900">Email Address</div>
                      <a href="mailto:braveboldliving@gmail.com" className="text-brave-700 font-semibold hover:underline break-all">
                        braveboldliving@gmail.com
                      </a>
                      <div className="text-[11px] text-stone-500 mt-0.5">Inquiries answered within 24h</div>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 p-4 rounded-2xl bg-brave-50/70 border border-brave-100 hover:border-brave-200 transition-colors">
                    <div className="w-10 h-10 rounded-xl bg-brave-100 text-brave-700 flex items-center justify-center shrink-0">
                      <Shield className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="font-bold text-stone-900">Foundation Branch</div>
                      <div className="text-xs text-stone-600">Brave Bold Foundation 501(c)(3)</div>
                      <div className="text-[11px] text-stone-500 mt-0.5">Supporting Crohn's, IBS, HS & Autoimmune</div>
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>

            {/* Prayer & Care Note with Live Butterfly */}
            <ScrollReveal direction="left" delay={200}>
              <div className="foundation-gradient text-white rounded-3xl p-6 shadow-md space-y-2 relative overflow-hidden hover-lift">
                <div className="absolute right-4 bottom-4 opacity-30">
                  <LiveButterfly size="sm" variant="gold" flying={true} />
                </div>
                <div className="text-xs font-bold uppercase tracking-wider text-sunshine-300 flex items-center gap-1.5">
                  <Heart className="w-4 h-4 fill-sunshine-300" />
                  <span>You Belong Here</span>
                </div>
                <p className="text-xs text-stone-300 leading-relaxed">
                  “Thank you for coming with us on this journey. God’s doing something beautiful here—and I’m glad you’re part of it.”
                </p>
                <div className="text-xs font-bold text-white pt-1">— Chrislene Terilus</div>
              </div>
            </ScrollReveal>
          </div>

          {/* Right Column: Contact Form */}
          <div className="md:col-span-7">
            <ScrollReveal direction="right" delay={150}>
              <div className="bg-white rounded-3xl p-8 sm:p-12 shadow-lg border border-stone-200 hover-lift">
                {submitted ? (
                  <div className="text-center py-12 space-y-4">
                    <div className="w-16 h-16 bg-brave-50 text-brave-600 rounded-full flex items-center justify-center mx-auto shadow-inner">
                      <CheckCircle2 className="w-10 h-10 text-brave-700" />
                    </div>
                    <h3 className="font-serif text-3xl font-bold text-stone-900">
                      Message Sent With Love!
                    </h3>
                    <p className="text-xs sm:text-sm text-stone-600 max-w-md mx-auto leading-relaxed">
                      Thank you, <strong>{name}</strong>. Your inquiry has been routed into our CRM management system and our team will get back to you at <strong>{email}</strong> promptly.
                    </p>
                    <button
                      onClick={() => {
                        setSubmitted(false);
                        setName('');
                        setEmail('');
                        setPhone('');
                        setSubject('');
                        setMessage('');
                      }}
                      className="px-6 py-2.5 bg-stone-900 hover:bg-stone-800 text-white text-xs font-bold rounded-xl transition-all hover:scale-103"
                    >
                      Send Another Note
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4 text-xs">
                    <h3 className="font-serif text-2xl font-bold text-stone-900">
                      Send Us a Direct Message
                    </h3>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block font-semibold text-stone-700 mb-1">Your Full Name *</label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. Sarah Jenkins"
                          value={name}
                          onChange={e => setName(e.target.value)}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 focus:ring-2 focus:ring-brave-400 focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block font-semibold text-stone-700 mb-1">Email Address *</label>
                        <input
                          type="email"
                          required
                          placeholder="sarah@example.com"
                          value={email}
                          onChange={e => setEmail(e.target.value)}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 focus:ring-2 focus:ring-brave-400 focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block font-semibold text-stone-700 mb-1">Phone Number (Optional)</label>
                        <input
                          type="tel"
                          placeholder="(555) 000-0000"
                          value={phone}
                          onChange={e => setPhone(e.target.value)}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 focus:ring-2 focus:ring-brave-400 focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block font-semibold text-stone-700 mb-1">Inquiry Category *</label>
                        <select
                          value={category}
                          onChange={e => setCategory(e.target.value as any)}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white focus:ring-2 focus:ring-brave-400 focus:outline-none"
                        >
                          <option value="general">General Inquiry</option>
                          <option value="foundation">Brave Bold Foundation & Autoimmune</option>
                          <option value="event_planning">Event Planning (Terilco Events)</option>
                          <option value="coaching">Etiquette & Empowerment Coaching</option>
                          <option value="speaking">Keynote Speaking & Media</option>
                          <option value="volunteer">Volunteer & Care Packing</option>
                          <option value="partnership">Church & Corporate Partnership</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block font-semibold text-stone-700 mb-1">Subject *</label>
                      <input
                        type="text"
                        required
                        placeholder="Brief summary of your inquiry..."
                        value={subject}
                        onChange={e => setSubject(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 focus:ring-2 focus:ring-brave-400 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block font-semibold text-stone-700 mb-1">Your Message *</label>
                      <textarea
                        rows={4}
                        required
                        placeholder="Share how we can serve, pray for, or collaborate with you..."
                        value={message}
                        onChange={e => setMessage(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 focus:ring-2 focus:ring-brave-400 focus:outline-none"
                      />
                    </div>

                    <div className="pt-2">
                      <button
                        type="submit"
                        className="w-full py-3.5 bg-gradient-to-r from-brave-700 to-brave-800 hover:from-brave-800 hover:to-brave-900 text-white font-bold text-xs uppercase tracking-wider rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 hover:scale-102 active:scale-98"
                      >
                        <Send className="w-4 h-4" />
                        <span>Send Message to Team</span>
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </div>
  );
};
