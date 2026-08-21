import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../../context/StoreContext';
import {
  Heart,
  Mail,
  Phone,
  Shield,
  Sparkles,
  Send,
  CheckCircle2,
  Lock
} from 'lucide-react';

export const Footer: React.FC = () => {
  const { subscribeEmail, showToast } = useStore();
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    subscribeEmail(email.trim(), name.trim() || undefined);
    setEmail('');
    setName('');
    showToast('Thank you for subscribing to our community! 💛', 'success');
  };

  return (
    <footer className="bg-gradient-to-b from-stone-900 via-brave-950 to-stone-950 text-white border-t border-brave-900">
      {/* 1. Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12">
          {/* Col 1: Brand & Butterfly Logo (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <Link to="/" className="flex items-center gap-3">
              <div className="w-14 h-14 rounded-2xl bg-white p-1 border border-brave-300 flex items-center justify-center shadow-glow-teal overflow-hidden">
                <img
                  src="/logo.png"
                  alt="Brave Bold Living"
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <span className="font-serif font-bold text-xl tracking-tight text-white block">
                  Brave Bold <span className="text-sunshine-400 font-sans font-semibold">Living</span>
                </span>
                <span className="text-[11px] text-brave-300 font-medium tracking-wide">
                  Faith • Strength • Wellness
                </span>
              </div>
            </Link>

            <p className="text-xs sm:text-sm text-stone-300 leading-relaxed">
              Where faith meets fearlessness. Founded by Chrislene Terilus to walk alongside individuals and families facing autoimmune diagnoses, chronic illness, and life's deepest challenges.
            </p>

            <div className="pt-2 text-xs text-stone-400 space-y-1.5">
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-sunshine-400" />
                <a href="tel:6463198847" className="hover:text-white transition-colors">646-319-8847</a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-sunshine-400" />
                <a href="mailto:braveboldliving@gmail.com" className="hover:text-white transition-colors">braveboldliving@gmail.com</a>
              </div>
            </div>
          </div>

          {/* Col 2: Foundation & Autoimmune Navigation (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <div className="font-serif font-bold text-base text-white flex items-center gap-1.5">
              <Shield className="w-4 h-4 text-brave-400" />
              <span>Foundation Branch</span>
            </div>
            <ul className="space-y-2 text-xs text-stone-300">
              <li>
                <Link to="/foundation" className="hover:text-sunshine-300 transition-colors">
                  Brave Bold Foundation Hub
                </Link>
              </li>
              <li>
                <Link to="/foundation#autoimmune-resources" className="hover:text-sunshine-300 transition-colors">
                  Crohn's Disease & IBD Navigator
                </Link>
              </li>
              <li>
                <Link to="/foundation#autoimmune-resources" className="hover:text-sunshine-300 transition-colors">
                  Hidradenitis Suppurativa (HS) Guide
                </Link>
              </li>
              <li>
                <Link to="/foundation#autoimmune-resources" className="hover:text-sunshine-300 transition-colors">
                  IBS & Digestive Wellness
                </Link>
              </li>
              <li>
                <Link to="/foundation#financial-aid" className="hover:text-sunshine-300 transition-colors">
                  Prescription Copay Grants & PAPs
                </Link>
              </li>
              <li>
                <Link to="/foundation" className="hover:text-sunshine-300 transition-colors">
                  Request a Free Brave Box™
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Quick Links & Services (2 cols) */}
          <div className="lg:col-span-2 space-y-3">
            <div className="font-serif font-bold text-base text-white">Explore</div>
            <ul className="space-y-2 text-xs text-stone-300">
              <li>
                <Link to="/about" className="hover:text-sunshine-300 transition-colors">
                  About Chrislene
                </Link>
              </li>
              <li>
                <Link to="/blog" className="hover:text-sunshine-300 transition-colors">
                  Blog & Devotionals
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-sunshine-300 transition-colors">
                  Terilco Event Design
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-sunshine-300 transition-colors">
                  CPR & BLS Certification
                </Link>
              </li>
              <li>
                <Link to="/shop" className="hover:text-sunshine-300 transition-colors">
                  Inspirational Merch
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-sunshine-300 transition-colors">
                  Contact & Booking
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Newsletter & Spiritual Encouragement (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <div className="font-serif font-bold text-base text-white flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-sunshine-400" />
              <span>Warrior Newsletter</span>
            </div>
            <p className="text-xs text-stone-300 leading-relaxed">
              Receive uplifting devotionals, autoimmune insights, and foundation updates straight to your inbox.
            </p>

            <form onSubmit={handleNewsletterSubmit} className="space-y-2">
              <input
                type="text"
                placeholder="Your Name (Optional)"
                value={name}
                onChange={e => setName(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-stone-800/80 border border-stone-700 text-xs text-white placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-brave-400"
              />
              <div className="flex gap-1.5">
                <input
                  type="email"
                  required
                  placeholder="Enter email address"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-stone-800/80 border border-stone-700 text-xs text-white placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-brave-400"
                />
                <button
                  type="submit"
                  className="px-4 py-2.5 bg-gradient-to-r from-sunshine-500 to-sunshine-600 hover:from-sunshine-400 hover:to-sunshine-500 text-stone-950 font-bold rounded-xl text-xs transition-all shrink-0"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* 2. Bottom Copyright & Credits */}
      <div className="border-t border-stone-800 bg-stone-950 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-400">
          <div>
            &copy; {new Date().getFullYear()} Brave Bold Living & The Brave Bold Foundation. All rights reserved.
          </div>

          <div className="flex items-center gap-4">
            <span className="text-stone-500 italic">Designed with love by Fred Terilus</span>
            <span className="text-stone-700">|</span>
            <Link
              to="/admin"
              className="flex items-center gap-1 hover:text-white transition-colors"
            >
              <Lock className="w-3 h-3 text-stone-500" />
              <span>Admin CMS</span>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
