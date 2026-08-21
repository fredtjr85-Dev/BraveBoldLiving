import React from 'react';
import { useStore } from '../../context/StoreContext';
import {
  FileText,
  Package,
  Heart,
  Users,
  Eye,
  TrendingUp,
  Clock,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  CheckCircle2
} from 'lucide-react';

export const AdminDashboard: React.FC<{ onNavigate: (tab: any) => void }> = ({ onNavigate }) => {
  const { blogPosts, braveBoxes, donations, inquiries, subscribers, bookings } = useStore();

  const totalViews = blogPosts.reduce((acc, p) => acc + p.views, 0);
  const totalDonations = donations.reduce((acc, d) => acc + d.amount, 0);
  const pendingBoxes = braveBoxes.filter(b => b.status === 'pending' || b.status === 'preparing').length;
  const newInquiries = inquiries.filter(i => i.status === 'new').length;

  return (
    <div className="space-y-8 animate-in fade-in duration-200">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-stone-900 via-brave-950 to-stone-900 text-white rounded-3xl p-8 shadow-xl border border-stone-800 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 text-xs font-bold uppercase tracking-wider border border-amber-400/30">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Executive Mission Control</span>
          </div>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white">
            Welcome, Chrislene & Leadership Team
          </h2>
          <p className="text-xs sm:text-sm text-stone-300 max-w-xl leading-relaxed">
            Manage your digital sanctuary, constituent relationships, care package distribution, and AI co-pilots all in one unified platform.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => onNavigate('blogs')}
            className="px-4 py-2.5 bg-brave-600 hover:bg-brave-500 text-white rounded-xl text-xs font-bold transition-all shadow"
          >
            + New Article
          </button>
          <button
            onClick={() => onNavigate('ai')}
            className="px-4 py-2.5 bg-purple-700 hover:bg-purple-600 text-white rounded-xl text-xs font-bold transition-all shadow flex items-center gap-1.5"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>AI Co-Pilot</span>
          </button>
        </div>
      </div>

      {/* Metric Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {/* Card 1: Blog Articles */}
        <div
          onClick={() => onNavigate('blogs')}
          className="bg-white rounded-3xl p-6 shadow-sm border border-stone-200 hover:shadow-md hover:border-brave-300 transition-all cursor-pointer space-y-3"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-stone-500 uppercase tracking-wider">Blog Articles</span>
            <div className="w-10 h-10 rounded-2xl bg-brave-100 text-brave-800 flex items-center justify-center font-bold">
              <FileText className="w-5 h-5" />
            </div>
          </div>
          <div>
            <div className="font-serif text-3xl font-bold text-stone-900">{blogPosts.length}</div>
            <div className="text-[11px] text-stone-500 flex items-center gap-1 mt-1">
              <Eye className="w-3 h-3 text-stone-400" />
              <span>{totalViews.toLocaleString()} total lifetime reads</span>
            </div>
          </div>
        </div>

        {/* Card 2: Brave Boxes */}
        <div
          onClick={() => onNavigate('boxes')}
          className="bg-white rounded-3xl p-6 shadow-sm border border-stone-200 hover:shadow-md hover:border-amber-300 transition-all cursor-pointer space-y-3"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-stone-500 uppercase tracking-wider">Brave Boxes™</span>
            <div className="w-10 h-10 rounded-2xl bg-amber-100 text-amber-800 flex items-center justify-center font-bold">
              <Package className="w-5 h-5" />
            </div>
          </div>
          <div>
            <div className="font-serif text-3xl font-bold text-stone-900">{braveBoxes.length}</div>
            <div className="text-[11px] text-amber-700 font-semibold mt-1">
              {pendingBoxes} pending packing / shipment
            </div>
          </div>
        </div>

        {/* Card 3: Foundation Giving */}
        <div
          onClick={() => onNavigate('donors')}
          className="bg-white rounded-3xl p-6 shadow-sm border border-stone-200 hover:shadow-md hover:border-rose-300 transition-all cursor-pointer space-y-3"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-stone-500 uppercase tracking-wider">Giving Raised</span>
            <div className="w-10 h-10 rounded-2xl bg-rose-100 text-rose-800 flex items-center justify-center font-bold">
              <Heart className="w-5 h-5" />
            </div>
          </div>
          <div>
            <div className="font-serif text-3xl font-bold text-stone-900">${totalDonations.toLocaleString()}</div>
            <div className="text-[11px] text-emerald-700 font-semibold mt-1">
              {donations.length} recorded gifts
            </div>
          </div>
        </div>

        {/* Card 4: CRM Leads */}
        <div
          onClick={() => onNavigate('crm')}
          className="bg-white rounded-3xl p-6 shadow-sm border border-stone-200 hover:shadow-md hover:border-blue-300 transition-all cursor-pointer space-y-3"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-stone-500 uppercase tracking-wider">Inquiries & Leads</span>
            <div className="w-10 h-10 rounded-2xl bg-blue-100 text-blue-800 flex items-center justify-center font-bold">
              <Users className="w-5 h-5" />
            </div>
          </div>
          <div>
            <div className="font-serif text-3xl font-bold text-stone-900">{inquiries.length}</div>
            <div className="text-[11px] text-blue-700 font-semibold mt-1">
              {newInquiries} requiring attention
            </div>
          </div>
        </div>
      </div>

      {/* Quick Feeds Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Inquiries */}
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-stone-200 space-y-4">
          <div className="flex items-center justify-between border-b border-stone-100 pb-3">
            <h3 className="font-serif font-bold text-lg text-stone-900">Recent CRM Inquiries</h3>
            <button
              onClick={() => onNavigate('crm')}
              className="text-xs font-bold text-brave-700 hover:underline"
            >
              View All &rarr;
            </button>
          </div>

          <div className="space-y-3">
            {inquiries.slice(0, 4).map(inq => (
              <div
                key={inq.id}
                className="p-3.5 rounded-2xl bg-stone-50 border border-stone-100 flex items-start justify-between gap-3 text-xs"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-stone-900">{inq.name}</span>
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-stone-200 text-stone-700 font-semibold">
                      {inq.category}
                    </span>
                  </div>
                  <div className="text-stone-600 font-medium line-clamp-1">{inq.subject}</div>
                  <div className="text-[11px] text-stone-400">
                    {new Date(inq.createdAt).toLocaleDateString()}
                  </div>
                </div>

                <span
                  className={`text-[10px] px-2.5 py-1 rounded-full font-bold uppercase ${
                    inq.status === 'new'
                      ? 'bg-rose-100 text-rose-800'
                      : inq.status === 'in_progress'
                      ? 'bg-amber-100 text-amber-800'
                      : 'bg-emerald-100 text-emerald-800'
                  }`}
                >
                  {inq.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Brave Box Requests */}
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-stone-200 space-y-4">
          <div className="flex items-center justify-between border-b border-stone-100 pb-3">
            <h3 className="font-serif font-bold text-lg text-stone-900">Brave Boxes™ Queue</h3>
            <button
              onClick={() => onNavigate('boxes')}
              className="text-xs font-bold text-amber-700 hover:underline"
            >
              Manage Queue &rarr;
            </button>
          </div>

          <div className="space-y-3">
            {braveBoxes.slice(0, 4).map(box => (
              <div
                key={box.id}
                className="p-3.5 rounded-2xl bg-stone-50 border border-stone-100 flex items-start justify-between gap-3 text-xs"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-stone-900">{box.recipientName}</span>
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 font-semibold">
                      {box.condition}
                    </span>
                  </div>
                  <div className="text-stone-600 line-clamp-1">{box.personalStory}</div>
                  <div className="text-[11px] text-stone-400">
                    {box.city}, {box.state} • {new Date(box.submittedAt).toLocaleDateString()}
                  </div>
                </div>

                <span
                  className={`text-[10px] px-2.5 py-1 rounded-full font-bold uppercase ${
                    box.status === 'pending'
                      ? 'bg-amber-100 text-amber-800'
                      : box.status === 'preparing'
                      ? 'bg-blue-100 text-blue-800'
                      : 'bg-emerald-100 text-emerald-800'
                  }`}
                >
                  {box.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
