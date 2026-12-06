import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../../context/StoreContext';
import {
  LayoutDashboard,
  FileText,
  Users,
  Package,
  Heart,
  ShoppingBag,
  Shield,
  LogOut,
  Sparkles,
  Lock,
  ArrowLeft,
  Key,
  Calendar,
  Briefcase,
  Globe,
  Image as ImageIcon,
  CheckCircle2,
  X,
  AlertCircle
} from 'lucide-react';
import { AdminDashboard } from './AdminDashboard';
import { BlogManager } from './BlogManager';
import { CRMManager } from './CRMManager';
import { FoundationManager } from './FoundationManager';
import { ShopManager } from './ShopManager';
import { EventsManager } from './EventsManager';
import { ServicesManager } from './ServicesManager';
import { WebsiteSettingsManager } from './WebsiteSettingsManager';
import { MediaCenterManager } from './MediaCenterManager';
import { AdminAICopilot } from '../../components/ai/AdminAICopilot';
import { BRAVE_BOLD_LIVING_BUTTERFLY_LOGO_DATA_URI } from '../../assets/braveLogoData';

export const AdminLayout: React.FC = () => {
  const {
    isAdminLoggedIn,
    loginAdmin,
    logoutAdmin,
    adminSecurity,
    verifyRecoveryEmail,
    verifySecurityAnswer,
    resetAdminPin,
    showToast
  } = useStore();

  const [pinInput, setPinInput] = useState('');
  const [currentTab, setCurrentTab] = useState<
    'dashboard' | 'blogs' | 'crm' | 'events' | 'services' | 'shop' | 'website' | 'media' | 'boxes' | 'donors' | 'foundation' | 'ai'
  >('dashboard');

  // Password / PIN Reset Modal State
  const [isResetOpen, setIsResetOpen] = useState(false);
  const [resetStep, setResetStep] = useState<1 | 2 | 3 | 4>(1);
  const [resetEmail, setResetEmail] = useState('');
  const [resetAnswer, setResetAnswer] = useState('');
  const [newPin, setNewPin] = useState('');
  const [confirmPin, setConfirmPin] = useState('');

  const handleOpenReset = () => {
    setResetStep(1);
    setResetEmail('');
    setResetAnswer('');
    setNewPin('');
    setConfirmPin('');
    setIsResetOpen(true);
  };

  const handleVerifyEmail = (e: React.FormEvent) => {
    e.preventDefault();
    if (verifyRecoveryEmail(resetEmail)) {
      setResetStep(2);
      showToast('Email verified. Please answer your security question.', 'info');
    } else {
      showToast('Email address does not match administrative records.', 'error');
    }
  };

  const handleVerifyAnswer = (e: React.FormEvent) => {
    e.preventDefault();
    if (verifySecurityAnswer(resetAnswer)) {
      setResetStep(3);
      showToast('Security identity confirmed. Create your new PIN.', 'success');
    } else {
      showToast('Incorrect security answer. Please try again.', 'error');
    }
  };

  const handleSetNewPin = (e: React.FormEvent) => {
    e.preventDefault();
    if (newPin.length < 4) {
      showToast('PIN must be at least 4 digits.', 'error');
      return;
    }
    if (newPin !== confirmPin) {
      showToast('PIN entries do not match.', 'error');
      return;
    }
    resetAdminPin(newPin);
    setResetStep(4);
    showToast('PIN reset successfully! You may now sign in.', 'success');
  };

  if (!isAdminLoggedIn) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center p-4">
        <div className="bg-white rounded-3xl p-8 sm:p-12 shadow-2xl border border-stone-200 max-w-md w-full text-center space-y-6 animate-in zoom-in-95 duration-200">
          <div className="relative w-20 h-20 rounded-3xl bg-white p-2 border border-brave-200/80 flex items-center justify-center mx-auto shadow-xl">
            <img src={BRAVE_BOLD_LIVING_BUTTERFLY_LOGO_DATA_URI} alt="Brave Bold Living butterfly logo" className="w-full h-full object-contain" />
            <div className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full bg-stone-900 text-white flex items-center justify-center shadow-md">
              <Lock className="w-3.5 h-3.5 text-sunshine-400" />
            </div>
          </div>

          <div className="space-y-1">
            <h2 className="font-serif text-2xl font-bold text-stone-900">
              Admin CMS & CRM Portal
            </h2>
            <p className="text-xs text-stone-500">
              Administrative suite for Brave Bold Living & The Brave Bold Foundation.
            </p>
          </div>

          <form
            onSubmit={e => {
              e.preventDefault();
              loginAdmin(pinInput);
            }}
            className="space-y-4"
          >
            <div>
              <label className="block text-xs font-semibold text-stone-700 mb-1 text-left">
                Enter Secret Admin PIN
              </label>
              <input
                type="password"
                maxLength={8}
                placeholder="••••"
                value={pinInput}
                onChange={e => setPinInput(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-stone-300 text-center font-mono text-xl tracking-widest focus:ring-2 focus:ring-brave-400 focus:outline-none bg-stone-50 focus:bg-white"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3.5 bg-stone-900 hover:bg-stone-800 text-white font-bold text-xs uppercase tracking-wider rounded-xl shadow-lg transition-all hover:scale-103 flex items-center justify-center gap-2"
            >
              <span>Unlock Admin Portal</span>
            </button>
          </form>

          {/* Forgot PIN Recovery Button */}
          <div className="pt-1 flex flex-col items-center gap-2">
            <button
              type="button"
              onClick={handleOpenReset}
              className="text-xs text-brave-700 hover:text-brave-900 font-bold hover:underline flex items-center gap-1"
            >
              <Key className="w-3.5 h-3.5" />
              <span>Forgot PIN or Password?</span>
            </button>

            <Link
              to="/"
              className="text-xs text-stone-500 hover:text-stone-800 font-semibold flex items-center justify-center gap-1 mt-2"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Public Website</span>
            </Link>
          </div>
        </div>

        {/* PIN / Password Recovery Modal */}
        {isResetOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/75 backdrop-blur-sm animate-in fade-in">
            <div className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-8 shadow-2xl border border-stone-200 space-y-6 relative">
              <button
                onClick={() => setIsResetOpen(false)}
                className="absolute top-5 right-5 p-2 rounded-xl text-stone-400 hover:text-stone-700 hover:bg-stone-100"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="text-center space-y-1">
                <div className="w-12 h-12 rounded-2xl bg-brave-100 text-brave-800 flex items-center justify-center mx-auto mb-2">
                  <Key className="w-6 h-6" />
                </div>
                <h3 className="font-serif text-xl font-bold text-stone-900">
                  Admin PIN Recovery & Reset
                </h3>
                <p className="text-xs text-stone-500">
                  Step {resetStep} of 3 • Secure administrative authentication
                </p>
              </div>

              {/* Step 1: Email */}
              {resetStep === 1 && (
                <form onSubmit={handleVerifyEmail} className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-stone-700 mb-1">
                      Enter Authorized Administrator Email
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="admin@braveboldliving.com"
                      value={resetEmail}
                      onChange={e => setResetEmail(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-xs focus:ring-2 focus:ring-brave-400 focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 bg-brave-700 hover:bg-brave-800 text-white font-bold text-xs uppercase tracking-wider rounded-xl shadow"
                  >
                    Verify Email Address
                  </button>
                </form>
              )}

              {/* Step 2: Security Question */}
              {resetStep === 2 && (
                <form onSubmit={handleVerifyAnswer} className="space-y-4">
                  <div className="bg-stone-50 p-4 rounded-2xl border border-stone-200 text-xs">
                    <span className="font-semibold text-stone-500 block mb-1">Security Question:</span>
                    <span className="font-bold text-stone-900">{adminSecurity.securityQuestion}</span>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-stone-700 mb-1">
                      Your Answer *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Enter the secret phrase or answer..."
                      value={resetAnswer}
                      onChange={e => setResetAnswer(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-xs focus:ring-2 focus:ring-brave-400 focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 bg-brave-700 hover:bg-brave-800 text-white font-bold text-xs uppercase tracking-wider rounded-xl shadow"
                  >
                    Verify Security Answer
                  </button>
                </form>
              )}

              {/* Step 3: New PIN */}
              {resetStep === 3 && (
                <form onSubmit={handleSetNewPin} className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-stone-700 mb-1">
                      New Secret PIN (4-8 digits) *
                    </label>
                    <input
                      type="password"
                      required
                      maxLength={8}
                      placeholder="••••"
                      value={newPin}
                      onChange={e => setNewPin(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-center font-mono text-lg tracking-widest focus:ring-2 focus:ring-brave-400 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-stone-700 mb-1">
                      Confirm New PIN *
                    </label>
                    <input
                      type="password"
                      required
                      maxLength={8}
                      placeholder="••••"
                      value={confirmPin}
                      onChange={e => setConfirmPin(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-center font-mono text-lg tracking-widest focus:ring-2 focus:ring-brave-400 focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs uppercase tracking-wider rounded-xl shadow"
                  >
                    Save & Activate New PIN
                  </button>
                </form>
              )}

              {/* Step 4: Success */}
              {resetStep === 4 && (
                <div className="text-center space-y-4 py-2">
                  <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h4 className="font-serif font-bold text-lg text-stone-900">
                    PIN Successfully Updated!
                  </h4>
                  <p className="text-xs text-stone-600">
                    Your administrative credentials have been updated securely. You can now use your new PIN to log in.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setIsResetOpen(false);
                      setPinInput(newPin);
                    }}
                    className="w-full py-3 bg-stone-900 text-white font-bold text-xs uppercase tracking-wider rounded-xl shadow"
                  >
                    Return to Login
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-stone-100/70 pb-24">
      {/* Top Admin Navigation Bar */}
      <header className="bg-stone-900 text-white sticky top-0 z-30 border-b border-stone-800 shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link to="/" className="w-9 h-9 rounded-xl bg-white p-1 flex items-center justify-center border border-stone-700 shadow-sm overflow-hidden group">
              <img src={BRAVE_BOLD_LIVING_BUTTERFLY_LOGO_DATA_URI} alt="Brave Bold Living butterfly logo" className="w-full h-full object-contain group-hover:scale-105 transition-transform" />
            </Link>
            <div>
              <div className="font-serif font-bold text-sm text-white flex items-center gap-2">
                <span>Brave Bold Living CMS & CRM</span>
                <span className="text-[10px] bg-emerald-950 text-emerald-300 border border-emerald-700/60 px-2 py-0.2 rounded-full font-bold">
                  Enterprise Suite
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/"
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-stone-800 hover:bg-stone-700 text-xs font-semibold text-stone-200 transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>View Live Website</span>
            </Link>

            <button
              onClick={logoutAdmin}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-rose-950 hover:bg-rose-900 text-xs font-semibold text-rose-300 border border-rose-800 transition-colors"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </header>

      {/* Admin Dashboard Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8">
        {/* Mobile Horizontal Tab Navigation (lg:hidden) */}
        <div className="lg:hidden mb-6 bg-white rounded-2xl p-2 shadow-sm border border-stone-200 overflow-x-auto no-scrollbar flex items-center gap-1.5">
          {[
            { id: 'dashboard', label: 'Overview', icon: LayoutDashboard, color: 'text-amber-500' },
            { id: 'blogs', label: 'Blogs & Guests', icon: FileText, color: 'text-brave-500' },
            { id: 'crm', label: 'CRM & Leads', icon: Users, color: 'text-blue-500' },
            { id: 'events', label: 'Events', icon: Calendar, color: 'text-rose-500' },
            { id: 'services', label: 'Services', icon: Briefcase, color: 'text-teal-500' },
            { id: 'shop', label: 'Shop & Marketplaces', icon: ShoppingBag, color: 'text-purple-500' },
            { id: 'website', label: 'Website & Socials', icon: Globe, color: 'text-indigo-500' },
            { id: 'media', label: 'Media Center', icon: ImageIcon, color: 'text-amber-500' },
            { id: 'boxes', label: 'Brave Boxes™', icon: Package, color: 'text-amber-500' },
            { id: 'donors', label: 'Donations', icon: Heart, color: 'text-rose-500' },
            { id: 'foundation', label: 'Foundation', icon: Shield, color: 'text-emerald-500' },
            { id: 'ai', label: 'AI Copilot', icon: Sparkles, color: 'text-sunshine-500' }
          ].map(tab => {
            const Icon = tab.icon;
            const active = currentTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setCurrentTab(tab.id as any)}
                className={`px-3 py-2 rounded-xl text-xs font-bold whitespace-nowrap flex items-center gap-1.5 transition-all ${
                  active
                    ? 'bg-stone-900 text-white shadow-sm'
                    : 'bg-stone-50 hover:bg-stone-100 text-stone-700'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${active ? 'text-amber-300' : tab.color}`} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Desktop Sidebar Nav */}
          <aside className="hidden lg:block lg:col-span-3 bg-white rounded-3xl p-4 shadow-sm border border-stone-200 space-y-1">
            <div className="px-3 py-2 text-[10px] font-bold text-stone-700 uppercase tracking-wider">
              Management Suite
            </div>

            <button
              onClick={() => setCurrentTab('dashboard')}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-2xl text-xs font-bold transition-all ${
                currentTab === 'dashboard'
                  ? 'bg-stone-900 text-white shadow'
                  : 'text-stone-700 hover:bg-stone-100'
              }`}
            >
              <LayoutDashboard className="w-4 h-4 text-amber-400" />
              <span>Overview Dashboard</span>
            </button>

            <button
              onClick={() => setCurrentTab('blogs')}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-2xl text-xs font-bold transition-all ${
                currentTab === 'blogs'
                  ? 'bg-stone-900 text-white shadow'
                  : 'text-stone-700 hover:bg-stone-100'
              }`}
            >
              <FileText className="w-4 h-4 text-brave-400" />
              <span>Blog & Guest Submissions</span>
            </button>

            <button
              onClick={() => setCurrentTab('crm')}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-2xl text-xs font-bold transition-all ${
                currentTab === 'crm'
                  ? 'bg-stone-900 text-white shadow'
                  : 'text-stone-700 hover:bg-stone-100'
              }`}
            >
              <Users className="w-4 h-4 text-blue-400" />
              <span>CRM & Inquiries Pipeline</span>
            </button>

            <button
              onClick={() => setCurrentTab('events')}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-2xl text-xs font-bold transition-all ${
                currentTab === 'events'
                  ? 'bg-stone-900 text-white shadow'
                  : 'text-stone-700 hover:bg-stone-100'
              }`}
            >
              <Calendar className="w-4 h-4 text-rose-400" />
              <span>Events & Workshops</span>
            </button>

            <button
              onClick={() => setCurrentTab('services')}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-2xl text-xs font-bold transition-all ${
                currentTab === 'services'
                  ? 'bg-stone-900 text-white shadow'
                  : 'text-stone-700 hover:bg-stone-100'
              }`}
            >
              <Briefcase className="w-4 h-4 text-teal-400" />
              <span>Services & Bookings</span>
            </button>

            <button
              onClick={() => setCurrentTab('shop')}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-2xl text-xs font-bold transition-all ${
                currentTab === 'shop'
                  ? 'bg-stone-900 text-white shadow'
                  : 'text-stone-700 hover:bg-stone-100'
              }`}
            >
              <ShoppingBag className="w-4 h-4 text-purple-400" />
              <span>Shop & Multi-Marketplaces</span>
            </button>

            <button
              onClick={() => setCurrentTab('website')}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-2xl text-xs font-bold transition-all ${
                currentTab === 'website'
                  ? 'bg-stone-900 text-white shadow'
                  : 'text-stone-700 hover:bg-stone-100'
              }`}
            >
              <Globe className="w-4 h-4 text-indigo-400" />
              <span>Website Content & Socials</span>
            </button>

            <button
              onClick={() => setCurrentTab('media')}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-2xl text-xs font-bold transition-all ${
                currentTab === 'media'
                  ? 'bg-stone-900 text-white shadow'
                  : 'text-stone-700 hover:bg-stone-100'
              }`}
            >
              <ImageIcon className="w-4 h-4 text-amber-400" />
              <span>Media Center & Embeds</span>
            </button>

            <div className="pt-2 border-t border-stone-100">
              <div className="px-3 py-1 text-[10px] font-bold text-stone-500 uppercase tracking-wider">
                Foundation & Outreach
              </div>

              <button
                onClick={() => setCurrentTab('boxes')}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-2xl text-xs font-bold transition-all ${
                  currentTab === 'boxes'
                    ? 'bg-stone-900 text-white shadow'
                    : 'text-stone-700 hover:bg-stone-100'
                }`}
              >
                <Package className="w-4 h-4 text-amber-400" />
                <span>Brave Boxes™ Tracker</span>
              </button>

              <button
                onClick={() => setCurrentTab('donors')}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-2xl text-xs font-bold transition-all ${
                  currentTab === 'donors'
                    ? 'bg-stone-900 text-white shadow'
                    : 'text-stone-700 hover:bg-stone-100'
                }`}
              >
                <Heart className="w-4 h-4 text-rose-400" />
                <span>Donors & Giving</span>
              </button>

              <button
                onClick={() => setCurrentTab('foundation')}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-2xl text-xs font-bold transition-all ${
                  currentTab === 'foundation'
                    ? 'bg-stone-900 text-white shadow'
                    : 'text-stone-700 hover:bg-stone-100'
                }`}
              >
                <Shield className="w-4 h-4 text-emerald-400" />
                <span>Foundation Resources</span>
              </button>
            </div>

            <div className="pt-2 border-t border-stone-100">
              <button
                onClick={() => setCurrentTab('ai')}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-2xl text-xs font-bold transition-all ${
                  currentTab === 'ai'
                    ? 'bg-gradient-to-r from-purple-900 to-brave-900 text-white shadow'
                    : 'text-purple-800 hover:bg-purple-50'
                }`}
              >
                <Sparkles className="w-4 h-4 text-amber-400" />
                <span>AI Co-Pilot & Knowledge Base</span>
              </button>
            </div>
          </aside>

          {/* Main Module Content Area */}
          <main className="lg:col-span-9 space-y-6">
            {currentTab === 'dashboard' && <AdminDashboard onNavigate={setCurrentTab} />}
            {currentTab === 'blogs' && <BlogManager />}
            {currentTab === 'crm' && <CRMManager initialTab="inquiries" />}
            {currentTab === 'events' && <EventsManager />}
            {currentTab === 'services' && <ServicesManager />}
            {currentTab === 'shop' && <ShopManager />}
            {currentTab === 'website' && <WebsiteSettingsManager />}
            {currentTab === 'media' && <MediaCenterManager />}
            {currentTab === 'boxes' && <CRMManager initialTab="boxes" />}
            {currentTab === 'donors' && <CRMManager initialTab="donors" />}
            {currentTab === 'foundation' && <FoundationManager />}
            {currentTab === 'ai' && <AdminAICopilot />}
          </main>
        </div>
      </div>
    </div>
  );
};
