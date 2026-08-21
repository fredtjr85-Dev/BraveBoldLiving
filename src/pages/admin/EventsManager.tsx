import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { EventItem } from '../../types';
import {
  Calendar,
  Clock,
  MapPin,
  Video,
  Plus,
  Edit2,
  Trash2,
  Users,
  Search,
  CheckCircle2,
  X,
  Sparkles
} from 'lucide-react';

export const EventsManager: React.FC = () => {
  const { events, addEvent, updateEvent, deleteEvent } = useStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingEvent, setEditingEvent] = useState<EventItem | null>(null);

  // Form State
  const [title, setTitle] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [location, setLocation] = useState('');
  const [isVirtual, setIsVirtual] = useState(true);
  const [speaker, setSpeaker] = useState('Chrislene Terilus');
  const [category, setCategory] = useState('Foundation Support');
  const [description, setDescription] = useState('');

  const filteredEvents = events.filter(e =>
    e.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    e.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
    e.speaker.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleOpenNew = () => {
    setEditingEvent(null);
    setTitle('');
    setDate('');
    setTime('7:00 PM EST');
    setLocation('Virtual via Zoom (Global)');
    setIsVirtual(true);
    setSpeaker('Chrislene Terilus');
    setCategory('Foundation Support');
    setDescription('');
    setIsFormOpen(true);
  };

  const handleOpenEdit = (evt: EventItem) => {
    setEditingEvent(evt);
    setTitle(evt.title);
    setDate(evt.date);
    setTime(evt.time);
    setLocation(evt.location);
    setIsVirtual(evt.isVirtual);
    setSpeaker(evt.speaker);
    setCategory(evt.category);
    setDescription(evt.description);
    setIsFormOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !date || !time) return;

    if (editingEvent) {
      updateEvent(editingEvent.id, {
        title,
        date,
        time,
        location,
        isVirtual,
        speaker,
        category,
        description
      });
    } else {
      addEvent({
        title,
        date,
        time,
        location,
        isVirtual,
        speaker,
        category,
        description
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
              <Calendar className="w-6 h-6 text-brave-700" />
              <span>Events & Workshop Manager</span>
            </h2>
            <p className="text-xs text-stone-500">
              Manage virtual support circles, in-person galas, packing days, and speaking engagements.
            </p>
          </div>

          <button
            onClick={handleOpenNew}
            className="px-4 py-2.5 bg-brave-700 hover:bg-brave-800 text-white rounded-xl font-bold text-xs flex items-center gap-1.5 shadow transition-all hover:scale-105"
          >
            <Plus className="w-4 h-4" />
            <span>Create New Event</span>
          </button>
        </div>

        {/* Search */}
        <div className="relative">
          <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-3" />
          <input
            type="text"
            placeholder="Search events by title, category, or speaker..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 text-xs rounded-xl border border-stone-200 bg-stone-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brave-400"
          />
        </div>
      </div>

      {/* Events Table / Grid */}
      <div className="bg-white rounded-3xl overflow-hidden border border-stone-200 shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-stone-50 border-b border-stone-200 text-stone-500 font-bold uppercase tracking-wider">
              <tr>
                <th className="px-6 py-4">Event Title & Category</th>
                <th className="px-6 py-4">Date & Time</th>
                <th className="px-6 py-4">Location / Format</th>
                <th className="px-6 py-4">Speaker / Host</th>
                <th className="px-6 py-4">RSVPs</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {filteredEvents.map(evt => (
                <tr key={evt.id} className="hover:bg-stone-50/60 transition-colors">
                  <td className="px-6 py-4">
                    <div className="font-bold text-stone-900 text-sm line-clamp-1">{evt.title}</div>
                    <span className="inline-block mt-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-brave-50 text-brave-800 border border-brave-200">
                      {evt.category}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="font-bold text-stone-800">{evt.date}</div>
                    <div className="text-[11px] text-stone-500">{evt.time}</div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-1.5 text-stone-700">
                      {evt.isVirtual ? (
                        <span className="flex items-center gap-1 text-emerald-700 font-semibold bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
                          <Video className="w-3 h-3" /> Virtual
                        </span>
                      ) : (
                        <span className="flex items-center gap-1 text-stone-700">
                          <MapPin className="w-3.5 h-3.5 text-rose-500" />
                          <span className="line-clamp-1">{evt.location}</span>
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap font-medium text-stone-700">
                    {evt.speaker}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="flex items-center gap-1 font-bold text-brave-900 bg-brave-100 px-2.5 py-1 rounded-xl text-xs">
                      <Users className="w-3.5 h-3.5 text-brave-700" />
                      {evt.attendeesCount} Registered
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right space-x-2">
                    <button
                      onClick={() => handleOpenEdit(evt)}
                      className="p-1.5 rounded-lg bg-stone-100 hover:bg-stone-200 text-stone-700 transition-colors"
                      title="Edit Event"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => {
                        if (window.confirm(`Delete event "${evt.title}"?`)) {
                          deleteEvent(evt.id);
                        }
                      }}
                      className="p-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 transition-colors"
                      title="Delete Event"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal Form */}
      {isFormOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/70 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white rounded-3xl max-w-xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 shadow-2xl border border-stone-200 space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="font-serif text-xl font-bold text-stone-900">
                {editingEvent ? 'Edit Event' : 'Create New Event'}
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
                <label className="block text-xs font-semibold text-stone-700 mb-1">Event Title *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Faith Over Flare™ Support Circle"
                  value={title}
                  onChange={e => setTitle(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-xs focus:ring-2 focus:ring-brave-400 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">Date *</label>
                  <input
                    type="date"
                    required
                    value={date}
                    onChange={e => setDate(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-xs focus:ring-2 focus:ring-brave-400 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">Time *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. 7:00 PM - 8:30 PM EST"
                    value={time}
                    onChange={e => setTime(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-xs focus:ring-2 focus:ring-brave-400 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">Speaker / Host</label>
                  <input
                    type="text"
                    placeholder="Chrislene Terilus"
                    value={speaker}
                    onChange={e => setSpeaker(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-xs focus:ring-2 focus:ring-brave-400 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">Category</label>
                  <select
                    value={category}
                    onChange={e => setCategory(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-xs bg-white focus:ring-2 focus:ring-brave-400 focus:outline-none"
                  >
                    <option value="Foundation Support">Foundation Support</option>
                    <option value="Volunteer Outreach">Volunteer Outreach</option>
                    <option value="Etiquette & Coaching">Etiquette & Coaching</option>
                    <option value="Keynote & Gala">Keynote & Gala</option>
                    <option value="Wellness Workshop">Wellness Workshop</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">Location / Platform</label>
                <input
                  type="text"
                  placeholder="e.g. Virtual via Zoom or 123 Manhattan Ave, NY"
                  value={location}
                  onChange={e => setLocation(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-xs focus:ring-2 focus:ring-brave-400 focus:outline-none"
                />
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="isVirtualCheckbox"
                  checked={isVirtual}
                  onChange={e => setIsVirtual(e.target.checked)}
                  className="w-4 h-4 text-brave-600 rounded"
                />
                <label htmlFor="isVirtualCheckbox" className="text-xs text-stone-700 font-semibold cursor-pointer">
                  This is an online/virtual live stream event
                </label>
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">Description & Agenda</label>
                <textarea
                  rows={4}
                  placeholder="Details about what attendees will experience..."
                  value={description}
                  onChange={e => setDescription(e.target.value)}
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
                  {editingEvent ? 'Save Changes' : 'Publish Event'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
