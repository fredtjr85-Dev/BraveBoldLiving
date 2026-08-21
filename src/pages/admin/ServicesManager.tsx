import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { ServiceItem } from '../../types';
import {
  Briefcase,
  Clock,
  DollarSign,
  Plus,
  Edit2,
  Trash2,
  Search,
  X
} from 'lucide-react';

export const ServicesManager: React.FC = () => {
  const { services, addService, updateService, deleteService, bookings, updateBookingStatus } = useStore();
  const [activeTab, setActiveTab] = useState<'offerings' | 'bookings'>('offerings');
  const [searchQuery, setSearchQuery] = useState('');
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingService, setEditingService] = useState<ServiceItem | null>(null);

  // Form State
  const [title, setTitle] = useState('');
  const [subTitle, setSubTitle] = useState('');
  const [provider, setProvider] = useState('Chrislene Terilus');
  const [duration, setDuration] = useState('60 min session');
  const [priceText, setPriceText] = useState('Custom Quote / Packages');
  const [category, setCategory] = useState('Events & Experiences');
  const [image, setImage] = useState('https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=800&q=80');
  const [description, setDescription] = useState('');
  const [featuresText, setFeaturesText] = useState('');

  const filteredServices = services.filter(s =>
    s.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.provider.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredBookings = bookings.filter(b =>
    b.clientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    b.serviceTitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
    b.clientEmail.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleOpenNew = () => {
    setEditingService(null);
    setTitle('');
    setSubTitle('');
    setProvider('Chrislene Terilus');
    setDuration('60 min session');
    setPriceText('Custom Quote');
    setCategory('Events & Experiences');
    setImage('https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=800&q=80');
    setDescription('');
    setFeaturesText('');
    setIsFormOpen(true);
  };

  const handleOpenEdit = (srv: ServiceItem) => {
    setEditingService(srv);
    setTitle(srv.title);
    setSubTitle(srv.subTitle);
    setProvider(srv.provider);
    setDuration(srv.duration);
    setPriceText(srv.priceText);
    setCategory(srv.category);
    setImage(srv.image);
    setDescription(srv.description);
    setFeaturesText((srv.features || []).join('\n'));
    setIsFormOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !description) return;

    const features = featuresText
      .split('\n')
      .map(f => f.trim())
      .filter(Boolean);

    if (editingService) {
      updateService(editingService.id, {
        title,
        subTitle,
        provider,
        duration,
        priceText,
        category,
        image,
        description,
        features
      });
    } else {
      addService({
        title,
        subTitle,
        provider,
        duration,
        priceText,
        category,
        image,
        description,
        features
      });
    }
    setIsFormOpen(false);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* Top Header */}
      <div className="bg-white rounded-3xl p-6 border border-stone-200 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="font-serif text-2xl font-bold text-stone-900 flex items-center gap-2">
              <Briefcase className="w-6 h-6 text-brave-700" />
              <span>Services & Bookings Hub</span>
            </h2>
            <p className="text-xs text-stone-500">
              Manage professional service offerings, consulting packages, CPR training, and client appointments.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleOpenNew}
              className="px-4 py-2.5 bg-brave-700 hover:bg-brave-800 text-white rounded-xl font-bold text-xs flex items-center gap-1.5 shadow transition-all hover:scale-105"
            >
              <Plus className="w-4 h-4" />
              <span>Add Service Offering</span>
            </button>
          </div>
        </div>

        {/* Tab Toggle */}
        <div className="flex gap-2 p-1 bg-stone-100 rounded-2xl text-xs font-bold w-fit">
          <button
            onClick={() => setActiveTab('offerings')}
            className={`px-4 py-2 rounded-xl transition-all ${
              activeTab === 'offerings' ? 'bg-stone-900 text-white shadow' : 'text-stone-700 hover:bg-stone-200'
            }`}
          >
            Service Offerings ({services.length})
          </button>
          <button
            onClick={() => setActiveTab('bookings')}
            className={`px-4 py-2 rounded-xl transition-all ${
              activeTab === 'bookings' ? 'bg-stone-900 text-white shadow' : 'text-stone-700 hover:bg-stone-200'
            }`}
          >
            Client Bookings ({bookings.length})
          </button>
        </div>

        {/* Search */}
        <div className="relative">
          <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-3" />
          <input
            type="text"
            placeholder="Search by title, client, or category..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 text-xs rounded-xl border border-stone-200 bg-stone-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brave-400"
          />
        </div>
      </div>

      {/* Tab 1: Service Offerings */}
      {activeTab === 'offerings' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredServices.map(srv => (
            <div key={srv.id} className="bg-white rounded-3xl overflow-hidden border border-stone-200 shadow-sm flex flex-col justify-between hover:shadow-md transition-all">
              <div>
                <div className="aspect-[16/9] bg-stone-100 relative overflow-hidden">
                  <img src={srv.image} alt={srv.title} className="w-full h-full object-cover" />
                  <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-white/90 backdrop-blur-md text-brave-900 font-bold text-xs shadow-sm">
                    {srv.category}
                  </span>
                </div>

                <div className="p-6 space-y-3">
                  <div>
                    <h3 className="font-serif text-xl font-bold text-stone-900">{srv.title}</h3>
                    <p className="text-xs text-stone-500">{srv.subTitle}</p>
                  </div>

                  <p className="text-xs text-stone-600 line-clamp-3 leading-relaxed">
                    {srv.description}
                  </p>

                  <div className="flex flex-wrap items-center gap-3 pt-2 text-xs font-semibold text-stone-700">
                    <span className="flex items-center gap-1 bg-stone-50 px-2.5 py-1 rounded-lg border border-stone-200">
                      <Clock className="w-3.5 h-3.5 text-brave-600" /> {srv.duration}
                    </span>
                    <span className="flex items-center gap-1 bg-sunshine-50 text-sunshine-900 px-2.5 py-1 rounded-lg border border-sunshine-200">
                      <DollarSign className="w-3.5 h-3.5 text-sunshine-600" /> {srv.priceText}
                    </span>
                  </div>
                </div>
              </div>

              <div className="p-6 pt-0 flex items-center justify-between border-t border-stone-100 pt-4">
                <span className="text-[11px] text-stone-500 font-medium">Provider: {srv.provider}</span>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleOpenEdit(srv)}
                    className="px-3 py-1.5 bg-stone-100 hover:bg-stone-200 text-stone-800 rounded-xl text-xs font-bold transition-colors flex items-center gap-1"
                  >
                    <Edit2 className="w-3.5 h-3.5" /> Edit
                  </button>
                  <button
                    onClick={() => {
                      if (window.confirm(`Delete service "${srv.title}"?`)) {
                        deleteService(srv.id);
                      }
                    }}
                    className="p-1.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Tab 2: Client Bookings */}
      {activeTab === 'bookings' && (
        <div className="bg-white rounded-3xl overflow-hidden border border-stone-200 shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-stone-50 border-b border-stone-200 text-stone-500 font-bold uppercase tracking-wider">
                <tr>
                  <th className="px-6 py-4">Client & Contact</th>
                  <th className="px-6 py-4">Service Requested</th>
                  <th className="px-6 py-4">Scheduled Date & Time</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {filteredBookings.map(bk => (
                  <tr key={bk.id} className="hover:bg-stone-50/60 transition-colors">
                    <td className="px-6 py-4">
                      <div className="font-bold text-stone-900 text-sm">{bk.clientName}</div>
                      <div className="text-[11px] text-stone-500">{bk.clientEmail}</div>
                      <div className="text-[10px] text-stone-400">{bk.clientPhone}</div>
                    </td>
                    <td className="px-6 py-4 font-semibold text-stone-800 max-w-xs">
                      {bk.serviceTitle}
                      {bk.notes && <div className="text-[11px] text-stone-500 font-normal mt-0.5 line-clamp-1">"{bk.notes}"</div>}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="font-bold text-stone-900">{bk.date}</div>
                      <div className="text-[11px] text-stone-500">{bk.timeSlot}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <select
                        value={bk.status}
                        onChange={e => updateBookingStatus(bk.id, e.target.value as any)}
                        className={`text-[11px] font-bold px-2.5 py-1 rounded-xl border focus:outline-none ${
                          bk.status === 'confirmed'
                            ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                            : bk.status === 'completed'
                            ? 'bg-blue-50 text-blue-800 border-blue-200'
                            : bk.status === 'rescheduled'
                            ? 'bg-amber-50 text-amber-800 border-amber-200'
                            : 'bg-rose-50 text-rose-800 border-rose-200'
                        }`}
                      >
                        <option value="confirmed">Confirmed</option>
                        <option value="completed">Completed</option>
                        <option value="rescheduled">Rescheduled</option>
                        <option value="cancelled">Cancelled</option>
                      </select>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-stone-500 font-medium">
                      {new Date(bk.createdAt).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Modal Form */}
      {isFormOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/70 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white rounded-3xl max-w-xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 shadow-2xl border border-stone-200 space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="font-serif text-xl font-bold text-stone-900">
                {editingService ? 'Edit Service Offering' : 'Add Service Offering'}
              </h3>
              <button
                onClick={() => setIsFormOpen(false)}
                className="p-2 rounded-xl text-stone-400 hover:text-stone-700 hover:bg-stone-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">Service Title *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Event Planning & Coordinating"
                  value={title}
                  onChange={e => setTitle(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-xs focus:ring-2 focus:ring-brave-400 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">Sub-Headline</label>
                <input
                  type="text"
                  placeholder="e.g. Luxury Private & Corporate Event Production"
                  value={subTitle}
                  onChange={e => setSubTitle(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-xs focus:ring-2 focus:ring-brave-400 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">Category</label>
                  <select
                    value={category}
                    onChange={e => setCategory(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-xs bg-white focus:ring-2 focus:ring-brave-400 focus:outline-none"
                  >
                    <option value="Events & Experiences">Events & Experiences</option>
                    <option value="Coaching & Empowerment">Coaching & Empowerment</option>
                    <option value="Health & Certifications">Health & Certifications</option>
                    <option value="Concierge & Family Care">Concierge & Family Care</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">Provider / Host</label>
                  <input
                    type="text"
                    placeholder="Chrislene Terilus"
                    value={provider}
                    onChange={e => setProvider(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-xs focus:ring-2 focus:ring-brave-400 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">Duration</label>
                  <input
                    type="text"
                    placeholder="e.g. 60 min session"
                    value={duration}
                    onChange={e => setDuration(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-xs focus:ring-2 focus:ring-brave-400 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">Pricing / Rate Display</label>
                  <input
                    type="text"
                    placeholder="e.g. $150 / session or Custom Quote"
                    value={priceText}
                    onChange={e => setPriceText(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-xs focus:ring-2 focus:ring-brave-400 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">Featured Photo URL</label>
                <input
                  type="url"
                  value={image}
                  onChange={e => setImage(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-xs focus:ring-2 focus:ring-brave-400 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">Description *</label>
                <textarea
                  rows={3}
                  required
                  placeholder="Overview of the service..."
                  value={description}
                  onChange={e => setDescription(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-xs focus:ring-2 focus:ring-brave-400 focus:outline-none"
                ></textarea>
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">Key Features / Deliverables (One per line)</label>
                <textarea
                  rows={3}
                  placeholder="Concept design & floorplans&#10;Vendor contract vetting&#10;Full day-of coordination"
                  value={featuresText}
                  onChange={e => setFeaturesText(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-xs focus:ring-2 focus:ring-brave-400 focus:outline-none"
                ></textarea>
              </div>

              <div className="pt-3 flex items-center justify-end gap-3 border-t border-stone-100">
                <button
                  type="button"
                  onClick={() => setIsFormOpen(false)}
                  className="px-4 py-2 text-xs font-semibold text-stone-600 hover:bg-stone-100 rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-brave-700 hover:bg-brave-800 text-white rounded-xl text-xs font-bold shadow"
                >
                  {editingService ? 'Save Changes' : 'Add Service'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
