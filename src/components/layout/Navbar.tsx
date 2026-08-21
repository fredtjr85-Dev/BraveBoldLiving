import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useStore } from '../../context/StoreContext';
import { LiveButterfly } from '../common/LiveButterfly';
import {
  Heart,
  ShoppingBag,
  Menu,
  X,
  Sparkles,
  Shield,
  BookOpen,
  Calendar,
  ChevronDown
} from 'lucide-react';

interface NavbarProps {
  onOpenAssistant: () => void;
  onOpenDonate: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenAssistant, onOpenDonate }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [foundationDropdownOpen, setFoundationDropdownOpen] = useState(false);
  const location = useLocation();
  const { cart, setIsCartOpen } = useStore();

  const totalCartCount = cart.reduce((total, item) => total + item.quantity, 0);

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-brave-100 shadow-sm transition-all">
      {/* Top Notification Announcement Bar */}
      <div className="bg-gradient-to-r from-brave-950 via-brave-900 to-brave-950 text-white text-xs py-2 px-4 text-center border-b border-brave-700/50 flex items-center justify-center gap-2 relative overflow-hidden">
        <span className="inline-flex items-center gap-1.5 font-semibold text-sunshine-300">
          <Sparkles className="w-3.5 h-3.5 animate-pulse text-sunshine-400" />
          <span>Brave Bold Foundation 501(c)(3)</span>
        </span>
        <span className="hidden sm:inline text-brave-300">|</span>
        <span className="hidden sm:inline text-stone-200">
          Providing free Brave Boxes™ care packages for autoimmune warriors flaring or hospitalized.
        </span>
        <button
          onClick={onOpenDonate}
          className="ml-2 font-bold text-sunshine-400 hover:text-sunshine-300 underline text-[11px]"
        >
          Sponsor a Box &rarr;
        </button>
      </div>

      {/* Main Navbar */}
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Brand Logo with LIVE FLUTTERING BUTTERFLY */}
        <Link to="/" className="flex items-center gap-3 group">
          <div className="relative w-12 h-12 flex items-center justify-center rounded-2xl bg-white border border-brave-200/80 p-1 group-hover:shadow-glow-teal transition-all duration-300 group-hover:border-brave-400 overflow-hidden shadow-sm">
            <img src="/logo.png" alt="Brave Bold Living Logo" className="w-full h-full object-contain group-hover:scale-105 transition-transform" />
            <div className="absolute -top-1 -right-1 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity">
              <LiveButterfly size="xs" variant="teal" flying={true} interactive={false} showTrail={false} />
            </div>
          </div>
          <div className="flex flex-col">
            <span className="font-serif font-bold text-xl tracking-tight text-brave-950 leading-none group-hover:text-brave-700 transition-colors flex items-center gap-1">
              <span>Brave Bold</span>
              <span className="text-sunshine-600 font-sans tracking-normal font-semibold text-lg">Living</span>
            </span>
            <span className="text-[10px] tracking-widest text-stone-500 uppercase font-semibold mt-1">
              Faith • Strength • Wellness
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Links (md:flex on laptops, tablets and desktops) */}
        <div className="hidden md:flex items-center gap-0.5 lg:gap-1.5 xl:gap-2">
          <Link
            to="/"
            className={`px-2.5 lg:px-3 py-2 rounded-xl text-xs font-bold transition-all ${
              isActive('/')
                ? 'text-brave-900 bg-brave-100/70 shadow-sm'
                : 'text-stone-700 hover:text-brave-900 hover:bg-stone-50'
            }`}
          >
            Home
          </Link>

          <Link
            to="/about"
            className={`px-2.5 lg:px-3 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
              isActive('/about')
                ? 'text-brave-900 bg-brave-100/70 shadow-sm'
                : 'text-stone-700 hover:text-brave-900 hover:bg-stone-50'
            }`}
          >
            About Chrislene
          </Link>

          {/* Foundation Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setFoundationDropdownOpen(true)}
            onMouseLeave={() => setFoundationDropdownOpen(false)}
          >
            <Link
              to="/foundation"
              className={`px-2.5 lg:px-3 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1 ${
                isActive('/foundation')
                  ? 'text-brave-900 bg-brave-100/70 shadow-sm'
                  : 'text-stone-700 hover:text-brave-900 hover:bg-stone-50'
              }`}
            >
              <Shield className="w-3.5 h-3.5 text-brave-600" />
              <span>Foundation</span>
              <ChevronDown className="w-3 h-3 text-stone-400" />
            </Link>

            {foundationDropdownOpen && (
              <div className="absolute top-full left-0 w-72 bg-white rounded-2xl shadow-2xl border border-brave-100 p-2 space-y-1 animate-in fade-in-50 zoom-in-95 duration-150 z-50">
                <Link
                  to="/foundation"
                  className="block p-2.5 rounded-xl hover:bg-brave-50 transition-colors"
                >
                  <div className="font-serif font-bold text-xs text-brave-950">The Brave Bold Foundation</div>
                  <div className="text-[11px] text-stone-500">501(c)(3) Autoimmune Support Branch</div>
                </Link>
                <Link
                  to="/foundation#autoimmune-resources"
                  className="block p-2.5 rounded-xl hover:bg-brave-50 transition-colors"
                >
                  <div className="font-bold text-xs text-stone-800">Autoimmune Navigators</div>
                  <div className="text-[11px] text-stone-500">Crohn's, HS, IBS & Lupus Clinical Guides</div>
                </Link>
                <Link
                  to="/foundation#financial-aid"
                  className="block p-2.5 rounded-xl hover:bg-brave-50 transition-colors"
                >
                  <div className="font-bold text-xs text-stone-800">Copay Grants & Patient Assistance</div>
                  <div className="text-[11px] text-stone-500">Verified medication subsidies & helplines</div>
                </Link>
              </div>
            )}
          </div>

          <Link
            to="/blog"
            className={`px-2.5 lg:px-3 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1 whitespace-nowrap ${
              isActive('/blog')
                ? 'text-brave-900 bg-brave-100/70 shadow-sm'
                : 'text-stone-700 hover:text-brave-900 hover:bg-stone-50'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5 text-brave-600" />
            <span>Blog</span>
          </Link>

          <Link
            to="/services"
            className={`px-2.5 lg:px-3 py-2 rounded-xl text-xs font-bold transition-all ${
              isActive('/services')
                ? 'text-brave-900 bg-brave-100/70 shadow-sm'
                : 'text-stone-700 hover:text-brave-900 hover:bg-stone-50'
            }`}
          >
            Services
          </Link>

          <Link
            to="/shop"
            className={`px-2.5 lg:px-3 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1 ${
              isActive('/shop')
                ? 'text-brave-900 bg-brave-100/70 shadow-sm'
                : 'text-stone-700 hover:text-brave-900 hover:bg-stone-50'
            }`}
          >
            <ShoppingBag className="w-3.5 h-3.5 text-sunshine-600" />
            <span>Shop</span>
          </Link>

          <Link
            to="/events"
            className={`px-2.5 lg:px-3 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1 ${
              isActive('/events')
                ? 'text-brave-900 bg-brave-100/70 shadow-sm'
                : 'text-stone-700 hover:text-brave-900 hover:bg-stone-50'
            }`}
          >
            <Calendar className="w-3.5 h-3.5 text-brave-600" />
            <span>Events</span>
          </Link>

          <Link
            to="/contact"
            className={`px-2.5 lg:px-3 py-2 rounded-xl text-xs font-bold transition-all ${
              isActive('/contact')
                ? 'text-brave-900 bg-brave-100/70 shadow-sm'
                : 'text-stone-700 hover:text-brave-900 hover:bg-stone-50'
            }`}
          >
            Contact
          </Link>
        </div>

        {/* Right CTA Actions */}
        <div className="flex items-center gap-2 lg:gap-2.5">
          {/* AI Guide Companion Button with Live Butterfly icon */}
          <button
            onClick={onOpenAssistant}
            className="flex items-center gap-1.5 lg:gap-2 px-2.5 lg:px-3.5 py-2 rounded-xl bg-brave-50 hover:bg-brave-100 text-brave-900 font-bold text-xs border border-brave-200 shadow-sm transition-all hover:scale-105 active:scale-95 group whitespace-nowrap"
            title="Open Brave Guide AI Companion"
          >
            <div className="w-4 h-4 flex items-center justify-center">
              <LiveButterfly size="xs" variant="gold" flying={true} interactive={false} showTrail={false} />
            </div>
            <span className="hidden sm:inline font-bold">Brave Guide AI</span>
          </button>

          {/* Cart Trigger */}
          <button
            onClick={() => setIsCartOpen(true)}
            className="relative p-2 rounded-xl text-stone-700 hover:text-brave-900 hover:bg-stone-100 transition-colors"
            title="View Shopping Bag"
          >
            <ShoppingBag className="w-5 h-5 text-stone-700" />
            {totalCartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-sunshine-500 text-stone-950 text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center border-2 border-white shadow-sm animate-bounce">
                {totalCartCount}
              </span>
            )}
          </button>

          {/* Donate Button */}
          <button
            onClick={onOpenDonate}
            className="hidden sm:flex items-center gap-1.5 px-3.5 lg:px-4 py-2.5 rounded-xl bg-gradient-to-r from-brave-700 to-brave-800 hover:from-brave-800 hover:to-brave-900 text-white font-bold text-xs shadow-md shadow-brave-700/20 transition-all hover:scale-[1.03] active:scale-[0.98]"
          >
            <Heart className="w-3.5 h-3.5 fill-sunshine-300 text-sunshine-300" />
            <span>Donate</span>
          </button>

          {/* Mobile Hamburger Trigger (Only on screens < 768px) */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-xl text-stone-700 hover:bg-stone-100 md:hidden"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer Menu (Visible only when hamburger opened on mobile) */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-brave-100 bg-white px-4 py-6 space-y-3 animate-in slide-in-from-top-4 duration-200 shadow-xl">
          <div className="grid grid-cols-2 gap-2">
            <Link
              to="/"
              onClick={() => setMobileMenuOpen(false)}
              className="p-3 rounded-xl bg-stone-50 hover:bg-brave-50 text-xs font-bold text-stone-900"
            >
              Home
            </Link>
            <Link
              to="/about"
              onClick={() => setMobileMenuOpen(false)}
              className="p-3 rounded-xl bg-stone-50 hover:bg-brave-50 text-xs font-bold text-stone-900"
            >
              About Chrislene
            </Link>
            <Link
              to="/foundation"
              onClick={() => setMobileMenuOpen(false)}
              className="p-3 rounded-xl bg-brave-50 text-brave-900 text-xs font-bold flex items-center gap-1"
            >
              <Shield className="w-3.5 h-3.5 text-brave-700" />
              <span>Foundation 501(c)(3)</span>
            </Link>
            <Link
              to="/blog"
              onClick={() => setMobileMenuOpen(false)}
              className="p-3 rounded-xl bg-stone-50 hover:bg-brave-50 text-xs font-bold text-stone-900 flex items-center gap-1"
            >
              <BookOpen className="w-3.5 h-3.5 text-brave-700" />
              <span>Blog & Faith</span>
            </Link>
            <Link
              to="/services"
              onClick={() => setMobileMenuOpen(false)}
              className="p-3 rounded-xl bg-stone-50 hover:bg-brave-50 text-xs font-bold text-stone-900"
            >
              Services & CPR
            </Link>
            <Link
              to="/shop"
              onClick={() => setMobileMenuOpen(false)}
              className="p-3 rounded-xl bg-stone-50 hover:bg-brave-50 text-xs font-bold text-stone-900 flex items-center gap-1"
            >
              <ShoppingBag className="w-3.5 h-3.5 text-sunshine-600" />
              <span>Merch Shop</span>
            </Link>
            <Link
              to="/events"
              onClick={() => setMobileMenuOpen(false)}
              className="p-3 rounded-xl bg-stone-50 hover:bg-brave-50 text-xs font-bold text-stone-900"
            >
              Events
            </Link>
            <Link
              to="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="p-3 rounded-xl bg-stone-50 hover:bg-brave-50 text-xs font-bold text-stone-900"
            >
              Contact Us
            </Link>
          </div>

          <div className="pt-3 border-t border-stone-100 flex gap-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenDonate();
              }}
              className="flex-1 py-3 rounded-xl bg-brave-700 text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow"
            >
              <Heart className="w-3.5 h-3.5 fill-sunshine-300 text-sunshine-300" />
              <span>Donate to Foundation</span>
            </button>

            <Link
              to="/admin"
              onClick={() => setMobileMenuOpen(false)}
              className="px-4 py-3 rounded-xl bg-stone-900 text-white font-bold text-xs flex items-center justify-center"
            >
              Admin Portal
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};
