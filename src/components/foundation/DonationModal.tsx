import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { X, Heart, ShieldCheck, CheckCircle2, Gift, Sparkles, Download } from 'lucide-react';
import { DONATION_TIERS } from '../../data/foundation';

interface DonationModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialAmount?: number;
}

export const DonationModal: React.FC<DonationModalProps> = ({
  isOpen,
  onClose,
  initialAmount = 50
}) => {
  const { submitDonation } = useStore();
  const [amount, setAmount] = useState<number>(initialAmount);
  const [customAmount, setCustomAmount] = useState('');
  const [frequency, setFrequency] = useState<'one-time' | 'monthly'>('one-time');
  const [program, setProgram] = useState('Brave Boxes™ Care Package Program');
  const [donorName, setDonorName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [anonymous, setAnonymous] = useState(false);
  const [receipt, setReceipt] = useState<string | null>(null);

  if (!isOpen) return null;

  const currentAmount = customAmount ? parseFloat(customAmount) || 0 : amount;

  const handleSelectPreset = (val: number) => {
    setAmount(val);
    setCustomAmount('');
  };

  const handleCustomChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCustomAmount(e.target.value);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (currentAmount <= 0) return;

    const donation = submitDonation({
      donorName: anonymous ? 'Anonymous Supporter' : (donorName || 'Generous Donor'),
      email,
      amount: currentAmount,
      frequency,
      programDesignation: program,
      message: message || undefined,
      anonymous
    });

    setReceipt(donation.receiptNumber);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-stone-900/70 backdrop-blur-sm" onClick={onClose} />

      <div className="relative bg-white rounded-3xl shadow-2xl max-w-lg w-full p-6 sm:p-8 overflow-hidden z-10 animate-in zoom-in-95 duration-200">
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full text-stone-400 hover:text-stone-700 hover:bg-stone-100 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {receipt ? (
          <div className="text-center py-6 space-y-4">
            <div className="w-16 h-16 bg-amber-100 text-amber-600 rounded-full flex items-center justify-center mx-auto shadow-inner">
              <Heart className="w-9 h-9 fill-amber-600" />
            </div>
            <h3 className="font-serif text-2xl font-bold text-stone-900">
              Thank You for Your Generosity! 💛
            </h3>
            <p className="text-xs text-stone-600 max-w-sm mx-auto leading-relaxed">
              Your {frequency === 'monthly' ? 'monthly' : ''} gift of <strong>${currentAmount.toFixed(2)}</strong> brings hope and relief to families facing autoimmune illness.
            </p>

            <div className="p-4 bg-stone-50 border border-stone-200 rounded-2xl text-left space-y-1.5 text-xs text-stone-700">
              <div className="flex justify-between">
                <span className="text-stone-500">Tax Receipt #:</span>
                <span className="font-mono font-bold text-stone-900">{receipt}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-stone-500">Designation:</span>
                <span className="font-semibold text-stone-900">{program}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-stone-500">Date:</span>
                <span>{new Date().toLocaleDateString()}</span>
              </div>
            </div>

            <div className="pt-2 flex gap-2">
              <button
                onClick={() => {
                  setReceipt(null);
                  onClose();
                }}
                className="flex-1 py-3 bg-stone-900 hover:bg-stone-800 text-white rounded-xl text-xs font-bold transition-all"
              >
                Close Window
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-5">
            {/* Header */}
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-amber-500/15 text-amber-600 flex items-center justify-center">
                <Heart className="w-6 h-6 fill-amber-600" />
              </div>
              <div>
                <h3 className="font-serif font-bold text-2xl text-stone-900">
                  Brave Bold Foundation
                </h3>
                <span className="text-xs font-semibold text-emerald-700">
                  501(c)(3) Non-Profit • Tax-Deductible Giving
                </span>
              </div>
            </div>

            {/* Frequency Toggle */}
            <div className="flex p-1 bg-stone-100 rounded-2xl text-xs font-bold">
              <button
                type="button"
                onClick={() => setFrequency('one-time')}
                className={`flex-1 py-2 rounded-xl transition-all ${
                  frequency === 'one-time'
                    ? 'bg-white text-stone-900 shadow-sm'
                    : 'text-stone-500 hover:text-stone-800'
                }`}
              >
                Give One-Time
              </button>
              <button
                type="button"
                onClick={() => setFrequency('monthly')}
                className={`flex-1 py-2 rounded-xl flex items-center justify-center gap-1.5 transition-all ${
                  frequency === 'monthly'
                    ? 'bg-amber-600 text-white shadow-sm'
                    : 'text-stone-500 hover:text-stone-800'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Monthly Champion</span>
              </button>
            </div>

            {/* Tiers Grid */}
            <div className="space-y-2">
              <label className="block text-xs font-bold text-stone-700">Select Gift Amount</label>
              <div className="grid grid-cols-4 gap-2">
                {[25, 50, 100, 250].map(val => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => handleSelectPreset(val)}
                    className={`py-3 rounded-2xl font-serif text-base font-bold transition-all border ${
                      !customAmount && amount === val
                        ? 'border-amber-600 bg-amber-50 text-amber-900 ring-2 ring-amber-500/20'
                        : 'border-stone-200 bg-white text-stone-700 hover:border-stone-300'
                    }`}
                  >
                    ${val}
                  </button>
                ))}
              </div>

              <div className="relative pt-1">
                <span className="absolute left-3.5 top-3.5 text-stone-400 font-serif font-bold text-sm">$</span>
                <input
                  type="number"
                  placeholder="Or enter custom amount..."
                  value={customAmount}
                  onChange={handleCustomChange}
                  className="w-full pl-8 pr-4 py-2.5 rounded-xl border border-stone-300 text-xs focus:ring-2 focus:ring-amber-500 focus:outline-none"
                />
              </div>
            </div>

            {/* Impact Text */}
            <div className="p-3.5 rounded-2xl bg-amber-50/80 border border-amber-200/60 text-xs text-amber-950 flex items-start gap-2.5">
              <Gift className="w-4 h-4 text-amber-600 mt-0.5 shrink-0" />
              <div>
                <span className="font-bold">Your Direct Impact: </span>
                {currentAmount >= 250
                  ? 'Sponsors full foundation outreach programs and multiple family assistance care packages!'
                  : currentAmount >= 100
                  ? 'Funds an entire month of virtual warrior support circles and education toolkits!'
                  : currentAmount >= 50
                  ? 'Provides comfort packages & grocery relief for a family in medical transition!'
                  : 'Delivers 1 complete Brave Box™ packed with journals, blankets & prayer cards!'}
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-3 text-xs">
              <div>
                <label className="block font-semibold text-stone-700 mb-1">Designate My Gift To:</label>
                <select
                  value={program}
                  onChange={e => setProgram(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl border border-stone-300 bg-white focus:ring-2 focus:ring-amber-500 focus:outline-none"
                >
                  <option value="Brave Boxes™ Care Package Program">Brave Boxes™ Care Package Program</option>
                  <option value="Faith Over Flare™ Support Circles">Faith Over Flare™ Support Circles</option>
                  <option value="Brave Steps Forward™ Emergency Patient Aid">Brave Steps Forward™ Emergency Patient Aid</option>
                  <option value="General Foundation Support (Where Needed Most)">General Foundation Support (Where Needed Most)</option>
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <div>
                  <label className="block font-semibold text-stone-700 mb-1">Your Full Name</label>
                  <input
                    type="text"
                    disabled={anonymous}
                    placeholder="e.g. Rachel Adams"
                    value={donorName}
                    onChange={e => setDonorName(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-stone-300 focus:ring-2 focus:ring-amber-500 focus:outline-none disabled:opacity-50"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-stone-700 mb-1">Email (For Tax Receipt) *</label>
                  <input
                    type="email"
                    required
                    placeholder="rachel@example.com"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-stone-300 focus:ring-2 focus:ring-amber-500 focus:outline-none"
                  />
                </div>
              </div>

              <div className="flex items-center gap-2 pt-1">
                <input
                  type="checkbox"
                  id="anon-check"
                  checked={anonymous}
                  onChange={e => setAnonymous(e.target.checked)}
                  className="rounded text-amber-600 focus:ring-amber-500"
                />
                <label htmlFor="anon-check" className="text-stone-600 cursor-pointer">
                  Make my donation anonymous on the community donor wall
                </label>
              </div>

              <div className="pt-2 space-y-2">
                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-500 hover:to-amber-400 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg transition-all hover:scale-102"
                >
                  <Heart className="w-4 h-4 fill-white" />
                  <span>Complete Gift of ${currentAmount.toFixed(2)} {frequency === 'monthly' ? '/ Month' : ''}</span>
                </button>

                {/* Zeffy 0% Fee Option */}
                <a
                  href="https://www.zeffy.com/donation-form/braveboldfoundation"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2.5 px-3 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-300/80 font-bold text-[11px] flex items-center justify-center gap-1.5 transition-colors"
                >
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                  <span>Or Give via Zeffy (100% Free Platform • 0% Transaction Fees)</span>
                </a>
              </div>
            </form>

            <div className="flex items-center justify-center gap-1.5 text-[11px] text-stone-500">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              <span>100% Secure • Instant 501(c)(3) Tax Receipt</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
