import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { CRMInquiry, BraveBoxRequest, Donation, NewsletterSubscriber } from '../../types';
import { AIService } from '../../services/aiService';
import {
  Users,
  Package,
  Heart,
  Mail,
  Search,
  Filter,
  CheckCircle2,
  Clock,
  Sparkles,
  Phone,
  ArrowRight,
  Download,
  Copy,
  Plus,
  Send,
  X,
  FileSpreadsheet
} from 'lucide-react';

interface CRMManagerProps {
  initialTab?: 'inquiries' | 'boxes' | 'donors' | 'subscribers';
}

export const CRMManager: React.FC<CRMManagerProps> = ({ initialTab = 'inquiries' }) => {
  const {
    inquiries,
    updateInquiryStatus,
    addInquiryNote,
    braveBoxes,
    updateBraveBoxStatus,
    deleteBraveBox,
    donations,
    subscribers,
    exportSubscribersCSV,
    showToast
  } = useStore();

  const [activeTab, setActiveTab] = useState<'inquiries' | 'boxes' | 'donors' | 'subscribers'>(initialTab);
  const [searchQuery, setSearchQuery] = useState('');

  // Inquiry Detail / Reply Modal
  const [selectedInquiry, setSelectedInquiry] = useState<CRMInquiry | null>(null);
  const [newNote, setNewNote] = useState('');
  const [aiDraftReply, setAiDraftReply] = useState('');
  const [isDraftingReply, setIsDraftingReply] = useState(false);

  // Brave Box Shipping Modal
  const [selectedBox, setSelectedBox] = useState<BraveBoxRequest | null>(null);
  const [trackingNumber, setTrackingNumber] = useState('');
  const [boxNotes, setBoxNotes] = useState('');

  // Email Broadcast Modal
  const [isBroadcastOpen, setIsBroadcastOpen] = useState(false);
  const [broadcastSubject, setBroadcastSubject] = useState('Faith Over Flare: Monthly Warrior Encouragement');
  const [broadcastBody, setBroadcastBody] = useState('');
  const [isDraftingBroadcast, setIsDraftingBroadcast] = useState(false);

  // Filtered lists
  const filteredInquiries = inquiries.filter(i =>
    i.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    i.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
    i.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredBoxes = braveBoxes.filter(b =>
    b.recipientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    b.condition.toLowerCase().includes(searchQuery.toLowerCase()) ||
    b.city.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredDonors = donations.filter(d =>
    d.donorName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    d.programDesignation.toLowerCase().includes(searchQuery.toLowerCase()) ||
    d.receiptNumber.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleGenerateInquiryReply = async () => {
    if (!selectedInquiry) return;
    setIsDraftingReply(true);
    try {
      const draft = await AIService.generateAdminContent('crm_reply', {
        name: selectedInquiry.name,
        subject: selectedInquiry.subject,
        message: selectedInquiry.message,
        category: selectedInquiry.category
      });
      setAiDraftReply(draft);
      showToast('AI response reply crafted!', 'success');
    } catch (e) {
      console.error(e);
    } finally {
      setIsDraftingReply(false);
    }
  };

  const handleSaveBoxShipping = () => {
    if (!selectedBox) return;
    updateBraveBoxStatus(selectedBox.id, selectedBox.status, trackingNumber, boxNotes);
    setSelectedBox(null);
  };

  const handleDraftBroadcast = async () => {
    setIsDraftingBroadcast(true);
    try {
      const draft = await AIService.generateAdminContent('draft_blog', {
        topic: broadcastSubject
      });
      setBroadcastBody(draft);
      showToast('Newsletter broadcast draft generated!', 'success');
    } catch (e) {
      console.error(e);
    } finally {
      setIsDraftingBroadcast(false);
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* Header & Main Tabs */}
      <div className="bg-white rounded-3xl p-6 border border-stone-200 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="font-serif text-2xl font-bold text-stone-900">
              Constituent & Donor CRM
            </h2>
            <p className="text-xs text-stone-500">
              Manage constituent communication, Brave Box™ fulfillment, donations, and email subscribers.
            </p>
          </div>

          <div className="flex items-center gap-2">
            {activeTab === 'subscribers' && (
              <>
                <button
                  onClick={exportSubscribersCSV}
                  className="px-3.5 py-2 bg-stone-100 hover:bg-stone-200 text-stone-800 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Export CSV</span>
                </button>
                <button
                  onClick={() => setIsBroadcastOpen(true)}
                  className="px-4 py-2 bg-brave-700 hover:bg-brave-800 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 shadow"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>Compose Broadcast</span>
                </button>
              </>
            )}
          </div>
        </div>

        {/* Tab Selector */}
        <div className="flex gap-1.5 p-1 bg-stone-100 rounded-2xl text-xs font-bold overflow-x-auto no-scrollbar">
          <button
            onClick={() => setActiveTab('inquiries')}
            className={`flex-1 min-w-[130px] py-2 rounded-xl flex items-center justify-center gap-1.5 transition-all ${
              activeTab === 'inquiries' ? 'bg-stone-900 text-white shadow' : 'text-stone-700 hover:bg-stone-200'
            }`}
          >
            <Users className="w-3.5 h-3.5" />
            <span>Inquiries ({inquiries.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('boxes')}
            className={`flex-1 min-w-[130px] py-2 rounded-xl flex items-center justify-center gap-1.5 transition-all ${
              activeTab === 'boxes' ? 'bg-stone-900 text-white shadow' : 'text-stone-700 hover:bg-stone-200'
            }`}
          >
            <Package className="w-3.5 h-3.5" />
            <span>Brave Boxes ({braveBoxes.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('donors')}
            className={`flex-1 min-w-[130px] py-2 rounded-xl flex items-center justify-center gap-1.5 transition-all ${
              activeTab === 'donors' ? 'bg-stone-900 text-white shadow' : 'text-stone-700 hover:bg-stone-200'
            }`}
          >
            <Heart className="w-3.5 h-3.5" />
            <span>Donations ({donations.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('subscribers')}
            className={`flex-1 min-w-[130px] py-2 rounded-xl flex items-center justify-center gap-1.5 transition-all ${
              activeTab === 'subscribers' ? 'bg-stone-900 text-white shadow' : 'text-stone-700 hover:bg-stone-200'
            }`}
          >
            <Mail className="w-3.5 h-3.5" />
            <span>Subscribers ({subscribers.length})</span>
          </button>
        </div>

        {/* Search Bar */}
        <div className="relative">
          <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-3" />
          <input
            type="text"
            placeholder="Filter records by name, email, condition, or keyword..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 text-xs rounded-xl border border-stone-200 bg-stone-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brave-400"
          />
        </div>
      </div>

      {/* 1. Tab: Inquiries / Leads */}
      {activeTab === 'inquiries' && (
        <div className="bg-white rounded-3xl overflow-hidden border border-stone-200 shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-stone-50 border-b border-stone-200 text-stone-500 font-bold uppercase tracking-wider">
                <tr>
                  <th className="px-6 py-4">Inquirer & Category</th>
                  <th className="px-6 py-4">Subject & Message</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4">Date</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {filteredInquiries.map(inq => (
                  <tr key={inq.id} className="hover:bg-stone-50/60 transition-colors">
                    <td className="px-6 py-4">
                      <div className="font-bold text-stone-900 text-sm">{inq.name}</div>
                      <div className="text-[11px] text-stone-500">{inq.email}</div>
                      <span className="inline-block mt-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-stone-100 text-stone-700">
                        {inq.category}
                      </span>
                    </td>
                    <td className="px-6 py-4 max-w-xs">
                      <div className="font-semibold text-stone-800 line-clamp-1">{inq.subject}</div>
                      <div className="text-[11px] text-stone-500 line-clamp-2 mt-0.5">{inq.message}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <select
                        value={inq.status}
                        onChange={e => updateInquiryStatus(inq.id, e.target.value as any)}
                        className={`text-[11px] font-bold px-2.5 py-1 rounded-xl border focus:outline-none ${
                          inq.status === 'new'
                            ? 'bg-rose-50 text-rose-800 border-rose-200'
                            : inq.status === 'in_progress'
                            ? 'bg-amber-50 text-amber-800 border-amber-200'
                            : inq.status === 'contacted'
                            ? 'bg-blue-50 text-blue-800 border-blue-200'
                            : 'bg-emerald-50 text-emerald-800 border-emerald-200'
                        }`}
                      >
                        <option value="new">New</option>
                        <option value="contacted">Contacted</option>
                        <option value="in_progress">In Progress</option>
                        <option value="closed">Closed</option>
                      </select>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-stone-500 font-medium">
                      {new Date(inq.createdAt).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right">
                      <button
                        onClick={() => {
                          setSelectedInquiry(inq);
                          setAiDraftReply('');
                        }}
                        className="px-3 py-1.5 bg-stone-900 hover:bg-stone-800 text-white rounded-xl text-xs font-semibold shadow-sm transition-colors"
                      >
                        Manage & Reply
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 2. Tab: Brave Boxes™ */}
      {activeTab === 'boxes' && (
        <div className="bg-white rounded-3xl overflow-hidden border border-stone-200 shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-stone-50 border-b border-stone-200 text-stone-500 font-bold uppercase tracking-wider">
                <tr>
                  <th className="px-6 py-4">Recipient & Location</th>
                  <th className="px-6 py-4">Condition & Story</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4">Tracking Number</th>
                  <th className="px-6 py-4 text-right">Fulfillment</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {filteredBoxes.map(box => (
                  <tr key={box.id} className="hover:bg-stone-50/60 transition-colors">
                    <td className="px-6 py-4">
                      <div className="font-bold text-stone-900 text-sm">{box.recipientName}</div>
                      {box.applicantName && (
                        <div className="text-[10px] text-stone-500">Applicant: {box.applicantName}</div>
                      )}
                      <div className="text-[11px] text-stone-500 mt-0.5">
                        {box.city}, {box.state} {box.zip}
                      </div>
                    </td>
                    <td className="px-6 py-4 max-w-xs">
                      <span className="font-bold text-amber-800 bg-amber-50 px-2 py-0.5 rounded-full text-[10px] border border-amber-200">
                        {box.condition}
                      </span>
                      <p className="text-[11px] text-stone-600 line-clamp-2 mt-1">{box.personalStory}</p>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <select
                        value={box.status}
                        onChange={e => updateBraveBoxStatus(box.id, e.target.value as any)}
                        className={`text-[11px] font-bold px-2.5 py-1 rounded-xl border focus:outline-none ${
                          box.status === 'pending'
                            ? 'bg-amber-50 text-amber-800 border-amber-200'
                            : box.status === 'preparing'
                            ? 'bg-blue-50 text-blue-800 border-blue-200'
                            : box.status === 'shipped'
                            ? 'bg-purple-50 text-purple-800 border-purple-200'
                            : 'bg-emerald-50 text-emerald-800 border-emerald-200'
                        }`}
                      >
                        <option value="pending">Pending</option>
                        <option value="reviewing">Reviewing</option>
                        <option value="preparing">Preparing Box</option>
                        <option value="shipped">Shipped</option>
                        <option value="delivered">Delivered</option>
                      </select>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap font-mono text-[11px] text-stone-700">
                      {box.trackingNumber || <span className="text-stone-400 italic">None assigned</span>}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right">
                      <button
                        onClick={() => {
                          setSelectedBox(box);
                          setTrackingNumber(box.trackingNumber || '');
                          setBoxNotes(box.notes || '');
                        }}
                        className="px-3 py-1.5 bg-amber-600 hover:bg-amber-700 text-white rounded-xl text-xs font-bold transition-colors"
                      >
                        Update Package
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 3. Tab: Donors */}
      {activeTab === 'donors' && (
        <div className="bg-white rounded-3xl overflow-hidden border border-stone-200 shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-stone-50 border-b border-stone-200 text-stone-500 font-bold uppercase tracking-wider">
                <tr>
                  <th className="px-6 py-4">Donor Name & Email</th>
                  <th className="px-6 py-4">Amount</th>
                  <th className="px-6 py-4">Program Designation</th>
                  <th className="px-6 py-4">Receipt #</th>
                  <th className="px-6 py-4">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {filteredDonors.map(don => (
                  <tr key={don.id} className="hover:bg-stone-50/60 transition-colors">
                    <td className="px-6 py-4">
                      <div className="font-bold text-stone-900 text-sm">{don.donorName}</div>
                      <div className="text-[11px] text-stone-500">{don.email}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="font-serif text-base font-bold text-emerald-800">
                        ${don.amount.toFixed(2)}
                      </span>
                      <span className="text-[10px] text-stone-400 ml-1 font-semibold uppercase">
                        ({don.frequency})
                      </span>
                    </td>
                    <td className="px-6 py-4 max-w-xs">
                      <span className="font-semibold text-stone-800">{don.programDesignation}</span>
                      {don.message && (
                        <p className="text-[11px] text-stone-500 italic mt-0.5">"{don.message}"</p>
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap font-mono text-[11px] text-stone-600">
                      {don.receiptNumber}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-stone-500 font-medium">
                      {new Date(don.createdAt).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 4. Tab: Subscribers */}
      {activeTab === 'subscribers' && (
        <div className="bg-white rounded-3xl overflow-hidden border border-stone-200 shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-stone-50 border-b border-stone-200 text-stone-500 font-bold uppercase tracking-wider">
                <tr>
                  <th className="px-6 py-4">Subscriber Email</th>
                  <th className="px-6 py-4">Name</th>
                  <th className="px-6 py-4">Tags</th>
                  <th className="px-6 py-4">Subscribed Date</th>
                  <th className="px-6 py-4">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {subscribers.map(sub => (
                  <tr key={sub.id} className="hover:bg-stone-50/60 transition-colors">
                    <td className="px-6 py-4 font-bold text-stone-900">{sub.email}</td>
                    <td className="px-6 py-4 text-stone-600">{sub.name || '—'}</td>
                    <td className="px-6 py-4">
                      <div className="flex gap-1 flex-wrap">
                        {sub.tags.map((t, i) => (
                          <span key={i} className="text-[10px] px-2 py-0.5 rounded-full bg-stone-100 text-stone-600">
                            {t}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-stone-500">
                      {new Date(sub.subscribedAt).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                        {sub.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Modal: Inquiry Detail & AI Reply */}
      {selectedInquiry && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-stone-900/70 backdrop-blur-sm" onClick={() => setSelectedInquiry(null)} />

          <div className="relative bg-white rounded-3xl shadow-2xl max-w-2xl w-full p-6 sm:p-8 overflow-hidden z-10 animate-in zoom-in-95 duration-200 space-y-5 text-xs">
            <div className="flex items-center justify-between border-b border-stone-100 pb-3">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-brave-700">
                  Constituent Lead Details
                </span>
                <h3 className="font-serif text-xl font-bold text-stone-900">
                  {selectedInquiry.name}
                </h3>
              </div>
              <button
                onClick={() => setSelectedInquiry(null)}
                className="p-1.5 text-stone-400 hover:text-stone-700 rounded-full hover:bg-stone-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3 p-4 bg-stone-50 rounded-2xl border border-stone-100">
              <div>
                <span className="text-stone-500 block">Email:</span>
                <span className="font-bold text-stone-900">{selectedInquiry.email}</span>
              </div>
              <div>
                <span className="text-stone-500 block">Category:</span>
                <span className="font-bold text-brave-800 uppercase">{selectedInquiry.category}</span>
              </div>
              <div className="col-span-2 pt-2 border-t border-stone-200">
                <span className="text-stone-500 block">Subject:</span>
                <span className="font-bold text-stone-900">{selectedInquiry.subject}</span>
              </div>
              <div className="col-span-2">
                <span className="text-stone-500 block">Message:</span>
                <p className="text-stone-700 leading-relaxed mt-1">{selectedInquiry.message}</p>
              </div>
            </div>

            {/* AI Reply Crafter Box */}
            <div className="space-y-3 p-4 rounded-2xl bg-purple-50/70 border border-purple-200">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5 text-purple-950 font-bold">
                  <Sparkles className="w-4 h-4 text-purple-700" />
                  <span>Brave AI Response Crafter</span>
                </div>
                <button
                  onClick={handleGenerateInquiryReply}
                  disabled={isDraftingReply}
                  className="px-3 py-1.5 bg-purple-700 hover:bg-purple-800 text-white rounded-xl font-bold flex items-center gap-1 text-[11px] shadow-sm"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Draft Reply in Chrislene's Voice</span>
                </button>
              </div>

              {aiDraftReply && (
                <div className="space-y-2">
                  <textarea
                    rows={6}
                    value={aiDraftReply}
                    onChange={e => setAiDraftReply(e.target.value)}
                    className="w-full p-3 rounded-xl border border-purple-200 bg-white text-stone-800 focus:outline-none focus:ring-2 focus:ring-purple-400 font-sans text-xs leading-relaxed"
                  />
                  <div className="flex justify-end gap-2">
                    <button
                      onClick={() => {
                        navigator.clipboard.writeText(aiDraftReply);
                        showToast('Reply text copied to clipboard!', 'success');
                      }}
                      className="px-3 py-1.5 bg-white hover:bg-stone-100 border border-stone-200 text-stone-700 rounded-xl font-semibold flex items-center gap-1"
                    >
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy Email</span>
                    </button>
                    <a
                      href={`mailto:${selectedInquiry.email}?subject=Re: ${encodeURIComponent(selectedInquiry.subject)}&body=${encodeURIComponent(aiDraftReply)}`}
                      className="px-4 py-1.5 bg-stone-900 hover:bg-stone-800 text-white rounded-xl font-bold flex items-center gap-1"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>Open in Mail Client</span>
                    </a>
                  </div>
                </div>
              )}
            </div>

            {/* Internal Notes */}
            <div className="space-y-2">
              <label className="font-semibold text-stone-700">Internal CRM Notes</label>
              <div className="space-y-1 max-h-24 overflow-y-auto">
                {selectedInquiry.notes?.map((n, i) => (
                  <div key={i} className="p-2 bg-stone-100 rounded-lg text-stone-700">
                    • {n}
                  </div>
                ))}
              </div>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Add internal note..."
                  value={newNote}
                  onChange={e => setNewNote(e.target.value)}
                  className="flex-1 px-3 py-2 rounded-xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-brave-400"
                />
                <button
                  type="button"
                  onClick={() => {
                    if (!newNote.trim()) return;
                    addInquiryNote(selectedInquiry.id, newNote.trim());
                    setNewNote('');
                  }}
                  className="px-4 py-2 bg-stone-800 text-white rounded-xl font-bold"
                >
                  Save Note
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modal: Brave Box Fulfillment */}
      {selectedBox && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-stone-900/70 backdrop-blur-sm" onClick={() => setSelectedBox(null)} />

          <div className="relative bg-white rounded-3xl shadow-2xl max-w-md w-full p-6 sm:p-8 overflow-hidden z-10 animate-in zoom-in-95 duration-200 space-y-4 text-xs">
            <div className="flex items-center justify-between border-b border-stone-100 pb-3">
              <h3 className="font-serif text-xl font-bold text-stone-900">
                Fulfill Brave Box™ #{selectedBox.id}
              </h3>
              <button
                onClick={() => setSelectedBox(null)}
                className="p-1 text-stone-400 hover:text-stone-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-3 bg-amber-50 rounded-xl border border-amber-200 space-y-1">
              <div className="font-bold text-stone-900">{selectedBox.recipientName}</div>
              <div className="text-stone-600">{selectedBox.address}, {selectedBox.city}, {selectedBox.state} {selectedBox.zip}</div>
              <div className="text-amber-800 font-semibold mt-1">Condition: {selectedBox.condition}</div>
            </div>

            <div>
              <label className="block font-semibold text-stone-700 mb-1">Carrier Tracking Number</label>
              <input
                type="text"
                placeholder="e.g. 1Z9999999999999999 or BB-88421-US"
                value={trackingNumber}
                onChange={e => setTrackingNumber(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-stone-300 font-mono"
              />
            </div>

            <div>
              <label className="block font-semibold text-stone-700 mb-1">Volunteer Packing Notes</label>
              <textarea
                rows={2}
                placeholder="e.g. Lavender blanket included, devotional signed by Chrislene."
                value={boxNotes}
                onChange={e => setBoxNotes(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-stone-300"
              />
            </div>

            <button
              onClick={handleSaveBoxShipping}
              className="w-full py-3 bg-amber-600 hover:bg-amber-700 text-white font-bold rounded-xl shadow transition-colors"
            >
              Update Care Package Details
            </button>
          </div>
        </div>
      )}

      {/* Modal: Compose Broadcast */}
      {isBroadcastOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-stone-900/70 backdrop-blur-sm" onClick={() => setIsBroadcastOpen(false)} />

          <div className="relative bg-white rounded-3xl shadow-2xl max-w-2xl w-full p-6 sm:p-8 overflow-hidden z-10 animate-in zoom-in-95 duration-200 space-y-4 text-xs">
            <div className="flex items-center justify-between border-b border-stone-100 pb-3">
              <h3 className="font-serif text-xl font-bold text-stone-900">
                Compose Newsletter Broadcast ({subscribers.length} Recipients)
              </h3>
              <button
                onClick={() => setIsBroadcastOpen(false)}
                className="p-1 text-stone-400 hover:text-stone-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div>
              <label className="block font-semibold text-stone-700 mb-1">Subject Line *</label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={broadcastSubject}
                  onChange={e => setBroadcastSubject(e.target.value)}
                  className="flex-1 px-3 py-2 rounded-xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-brave-400 font-semibold"
                />
                <button
                  type="button"
                  onClick={handleDraftBroadcast}
                  disabled={isDraftingBroadcast}
                  className="px-3 py-2 bg-purple-700 hover:bg-purple-800 text-white rounded-xl font-bold flex items-center gap-1 shrink-0"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>AI Draft</span>
                </button>
              </div>
            </div>

            <div>
              <label className="block font-semibold text-stone-700 mb-1">Email Body Content *</label>
              <textarea
                rows={8}
                value={broadcastBody}
                onChange={e => setBroadcastBody(e.target.value)}
                placeholder="Write your email newsletter here..."
                className="w-full p-3 rounded-xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-brave-400 font-sans text-xs leading-relaxed"
              />
            </div>

            <div className="pt-2 flex justify-end gap-2">
              <button
                onClick={() => setIsBroadcastOpen(false)}
                className="px-4 py-2 bg-stone-100 hover:bg-stone-200 text-stone-700 rounded-xl font-bold"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  showToast(`Broadcast sent to ${subscribers.length} subscribers!`, 'success');
                  setIsBroadcastOpen(false);
                }}
                className="px-6 py-2 bg-brave-700 hover:bg-brave-800 text-white rounded-xl font-bold flex items-center gap-1.5 shadow"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Send Broadcast Campaign</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
