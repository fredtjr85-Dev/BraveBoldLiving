import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { X, Package, Heart, CheckCircle2, ShieldCheck, Send } from 'lucide-react';

interface BraveBoxModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const BraveBoxModal: React.FC<BraveBoxModalProps> = ({ isOpen, onClose }) => {
  const { submitBraveBoxRequest } = useStore();
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    recipientName: '',
    applicantName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    zip: '',
    condition: 'Crohn’s Disease',
    personalStory: '',
    favoriteColorOrComfortPreferences: ''
  });

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submitBraveBoxRequest({
      recipientName: formData.recipientName,
      applicantName: formData.applicantName || undefined,
      email: formData.email,
      phone: formData.phone,
      address: formData.address,
      city: formData.city,
      state: formData.state,
      zip: formData.zip,
      condition: formData.condition,
      personalStory: formData.personalStory,
      favoriteColorOrComfortPreferences: formData.favoriteColorOrComfortPreferences || undefined
    });
    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-stone-900/70 backdrop-blur-sm" onClick={onClose} />

      <div className="relative bg-white rounded-3xl shadow-2xl max-w-xl w-full p-6 sm:p-8 overflow-hidden z-10 animate-in zoom-in-95 duration-200">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full text-stone-400 hover:text-stone-700 hover:bg-stone-100 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="text-center py-8 space-y-4">
            <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-inner">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <h3 className="font-serif text-2xl font-bold text-stone-900">
              Request Received With Love 💛
            </h3>
            <p className="text-sm text-stone-600 max-w-md mx-auto leading-relaxed">
              We have received your Brave Box™ request for <strong>{formData.recipientName}</strong>. Our foundation volunteers review applications weekly and prepare packages with prayer, comfort items, and encouragement.
            </p>
            <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-2xl text-xs text-emerald-900 font-medium">
              We will send tracking updates to <strong>{formData.email}</strong> once your care package is shipped.
            </div>
            <button
              onClick={() => {
                setSubmitted(false);
                onClose();
              }}
              className="px-6 py-3 bg-stone-900 hover:bg-stone-800 text-white rounded-xl text-xs font-bold transition-all"
            >
              Close Window
            </button>
          </div>
        ) : (
          <div className="space-y-5">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center">
                <Package className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-serif font-bold text-2xl text-stone-900">
                  Request a Brave Box™
                </h3>
                <p className="text-xs text-stone-500">
                  Free care packages for individuals battling chronic illness or surgery.
                </p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-3.5 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-stone-700 mb-1">
                    Recipient's Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Maya Lin"
                    value={formData.recipientName}
                    onChange={e => setFormData({ ...formData, recipientName: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 focus:ring-2 focus:ring-brave-400 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-stone-700 mb-1">
                    Applicant Name (If applying for someone else)
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Rachel Lin (Sister)"
                    value={formData.applicantName}
                    onChange={e => setFormData({ ...formData, applicantName: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 focus:ring-2 focus:ring-brave-400 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-stone-700 mb-1">Email Address *</label>
                  <input
                    type="email"
                    required
                    placeholder="name@example.com"
                    value={formData.email}
                    onChange={e => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 focus:ring-2 focus:ring-brave-400 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-stone-700 mb-1">Phone Number *</label>
                  <input
                    type="tel"
                    required
                    placeholder="(555) 000-0000"
                    value={formData.phone}
                    onChange={e => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 focus:ring-2 focus:ring-brave-400 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-stone-700 mb-1">
                  Shipping Address (Home or Hospital Room) *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Street Address, Apt / Suite / Room #"
                  value={formData.address}
                  onChange={e => setFormData({ ...formData, address: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 focus:ring-2 focus:ring-brave-400 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="block font-semibold text-stone-700 mb-1">City *</label>
                  <input
                    type="text"
                    required
                    placeholder="City"
                    value={formData.city}
                    onChange={e => setFormData({ ...formData, city: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-stone-300 focus:ring-2 focus:ring-brave-400 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-stone-700 mb-1">State *</label>
                  <input
                    type="text"
                    required
                    placeholder="State"
                    value={formData.state}
                    onChange={e => setFormData({ ...formData, state: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-stone-300 focus:ring-2 focus:ring-brave-400 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-stone-700 mb-1">ZIP *</label>
                  <input
                    type="text"
                    required
                    placeholder="ZIP Code"
                    value={formData.zip}
                    onChange={e => setFormData({ ...formData, zip: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-stone-300 focus:ring-2 focus:ring-brave-400 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-stone-700 mb-1">
                  Condition / Illness Diagnosis *
                </label>
                <select
                  value={formData.condition}
                  onChange={e => setFormData({ ...formData, condition: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white focus:ring-2 focus:ring-brave-400 focus:outline-none"
                >
                  <option value="Crohn’s Disease">Crohn’s Disease (IBD)</option>
                  <option value="Hidradenitis Suppurativa (HS)">Hidradenitis Suppurativa (HS)</option>
                  <option value="Irritable Bowel Syndrome (IBS)">Irritable Bowel Syndrome (IBS)</option>
                  <option value="Ulcerative Colitis">Ulcerative Colitis</option>
                  <option value="Lupus (SLE)">Systemic Lupus Erythematosus</option>
                  <option value="Rheumatoid Arthritis">Rheumatoid Arthritis</option>
                  <option value="Other Chronic / Autoimmune Illness">Other Chronic / Autoimmune Illness</option>
                </select>
              </div>

              <div>
                <label className="block font-semibold text-stone-700 mb-1">
                  Share a bit of the warrior's journey *
                </label>
                <textarea
                  rows={2}
                  required
                  placeholder="What is the current health season, surgery, or struggle? How can we pray and encourage them?"
                  value={formData.personalStory}
                  onChange={e => setFormData({ ...formData, personalStory: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-xl border border-stone-300 focus:ring-2 focus:ring-brave-400 focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-semibold text-stone-700 mb-1">
                  Comfort Preferences (Favorite colors, scent sensitivities, tea vs. hot cocoa)
                </label>
                <input
                  type="text"
                  placeholder="e.g. Loves lavender, no fragrance, enjoys chamomile"
                  value={formData.favoriteColorOrComfortPreferences}
                  onChange={e => setFormData({ ...formData, favoriteColorOrComfortPreferences: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-xl border border-stone-300 focus:ring-2 focus:ring-brave-400 focus:outline-none"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-gradient-to-r from-amber-600 to-brave-600 hover:from-amber-500 hover:to-brave-500 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg transition-all"
                >
                  <Send className="w-4 h-4" />
                  <span>Submit Brave Box™ Application</span>
                </button>
              </div>
            </form>

            <div className="flex items-center justify-center gap-1.5 text-[11px] text-stone-500 pt-1">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>100% Free & Confidential • Provided by Brave Bold Foundation 501(c)(3)</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
