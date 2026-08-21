import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { AssistanceResource } from '../../types';
import { Shield, Plus, Edit2, Trash2, ExternalLink, Save, X, Phone } from 'lucide-react';

export const FoundationManager: React.FC = () => {
  const { resources, addResource, updateResource, deleteResource } = useStore();
  const [editingRes, setEditingRes] = useState<AssistanceResource | null>(null);
  const [isCreating, setIsCreating] = useState(false);

  // Form State
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<'financial' | 'advocacy' | 'support_group' | 'clinical_trial' | 'nutrition'>('financial');
  const [organization, setOrganization] = useState('');
  const [description, setDescription] = useState('');
  const [url, setUrl] = useState('');
  const [coverageTypes, setCoverageTypes] = useState('Medication Copays, Deductible Relief');
  const [phone, setPhone] = useState('');
  const [highlight, setHighlight] = useState(false);

  const handleStartCreate = () => {
    setEditingRes(null);
    setTitle('');
    setCategory('financial');
    setOrganization('');
    setDescription('');
    setUrl('');
    setCoverageTypes('Medication Copays, Deductible Relief');
    setPhone('');
    setHighlight(false);
    setIsCreating(true);
  };

  const handleStartEdit = (res: AssistanceResource) => {
    setEditingRes(res);
    setTitle(res.title);
    setCategory(res.category);
    setOrganization(res.organization);
    setDescription(res.description);
    setUrl(res.url);
    setCoverageTypes(res.coverageTypes.join(', '));
    setPhone(res.phone || '');
    setHighlight(!!res.highlight);
    setIsCreating(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !url.trim()) return;

    const covArray = coverageTypes.split(',').map(c => c.trim()).filter(Boolean);

    if (editingRes) {
      updateResource(editingRes.id, {
        title,
        category,
        organization,
        description,
        url,
        coverageTypes: covArray,
        phone: phone || undefined,
        highlight
      });
    } else {
      addResource({
        title,
        category,
        organization,
        description,
        url,
        coverageTypes: covArray,
        phone: phone || undefined,
        highlight
      });
    }

    setIsCreating(false);
    setEditingRes(null);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl p-6 border border-stone-200 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-serif text-2xl font-bold text-stone-900">Foundation Resources Directory</h2>
          <p className="text-xs text-stone-500">
            Manage vetted autoimmune support organizations, copay grants, and clinical trial networks.
          </p>
        </div>

        {!isCreating && (
          <button
            onClick={handleStartCreate}
            className="px-4 py-2 bg-emerald-800 hover:bg-emerald-900 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 shadow"
          >
            <Plus className="w-4 h-4" />
            <span>Add Assistance Resource</span>
          </button>
        )}
      </div>

      {isCreating ? (
        <form onSubmit={handleSave} className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200 shadow-md space-y-4 text-xs">
          <div className="flex items-center justify-between border-b border-stone-100 pb-3">
            <h3 className="font-serif text-lg font-bold text-stone-900">
              {editingRes ? 'Edit Resource Listing' : 'Create New Resource Listing'}
            </h3>
            <button
              type="button"
              onClick={() => setIsCreating(false)}
              className="p-1 text-stone-400 hover:text-stone-700"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-semibold text-stone-700 mb-1">Resource Title *</label>
              <input
                type="text"
                required
                value={title}
                onChange={e => setTitle(e.target.value)}
                placeholder="e.g. PAN Foundation Copay Program"
                className="w-full px-3.5 py-2 rounded-xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div>
              <label className="block font-semibold text-stone-700 mb-1">Category *</label>
              <select
                value={category}
                onChange={e => setCategory(e.target.value as any)}
                className="w-full px-3.5 py-2 rounded-xl border border-stone-300 bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
              >
                <option value="financial">Financial Grant / Copay Assistance</option>
                <option value="advocacy">Advocacy & Patient Legal Rights</option>
                <option value="support_group">Helpline & Support Group</option>
                <option value="clinical_trial">Clinical Trials & Research</option>
              </select>
            </div>

            <div>
              <label className="block font-semibold text-stone-700 mb-1">Organization Name</label>
              <input
                type="text"
                value={organization}
                onChange={e => setOrganization(e.target.value)}
                placeholder="e.g. Patient Access Network"
                className="w-full px-3.5 py-2 rounded-xl border border-stone-300"
              />
            </div>

            <div>
              <label className="block font-semibold text-stone-700 mb-1">Helpline Phone Number</label>
              <input
                type="text"
                value={phone}
                onChange={e => setPhone(e.target.value)}
                placeholder="e.g. 1-866-316-7263"
                className="w-full px-3.5 py-2 rounded-xl border border-stone-300"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block font-semibold text-stone-700 mb-1">Program Website URL *</label>
              <input
                type="url"
                required
                value={url}
                onChange={e => setUrl(e.target.value)}
                placeholder="https://..."
                className="w-full px-3.5 py-2 rounded-xl border border-stone-300 font-mono text-xs"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block font-semibold text-stone-700 mb-1">Description *</label>
              <textarea
                rows={2}
                required
                value={description}
                onChange={e => setDescription(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl border border-stone-300"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block font-semibold text-stone-700 mb-1">Coverage Types (Comma-separated)</label>
              <input
                type="text"
                value={coverageTypes}
                onChange={e => setCoverageTypes(e.target.value)}
                placeholder="Medication Copays, Deductibles, Travel Aid"
                className="w-full px-3.5 py-2 rounded-xl border border-stone-300"
              />
            </div>
          </div>

          <div className="flex items-center gap-2 pt-2">
            <input
              type="checkbox"
              id="hl-check"
              checked={highlight}
              onChange={e => setHighlight(e.target.checked)}
              className="rounded text-emerald-600 focus:ring-emerald-500"
            />
            <label htmlFor="hl-check" className="text-stone-700 cursor-pointer font-medium">
              Highlight as "★ Top Program" on public directory
            </label>
          </div>

          <div className="flex justify-end gap-2 pt-2 border-t border-stone-100">
            <button
              type="button"
              onClick={() => setIsCreating(false)}
              className="px-4 py-2 bg-stone-100 hover:bg-stone-200 text-stone-700 rounded-xl font-bold"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 bg-emerald-800 hover:bg-emerald-900 text-white rounded-xl font-bold"
            >
              Save Resource
            </button>
          </div>
        </form>
      ) : (
        <div className="bg-white rounded-3xl overflow-hidden border border-stone-200 shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-stone-50 border-b border-stone-200 text-stone-500 font-bold uppercase tracking-wider">
                <tr>
                  <th className="px-6 py-4">Resource & Organization</th>
                  <th className="px-6 py-4">Category</th>
                  <th className="px-6 py-4">Phone / Link</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {resources.map(res => (
                  <tr key={res.id} className="hover:bg-stone-50/60 transition-colors">
                    <td className="px-6 py-4 max-w-sm">
                      <div className="font-bold text-stone-900 text-sm flex items-center gap-1.5">
                        <span>{res.title}</span>
                        {res.highlight && (
                          <span className="text-[9px] bg-amber-100 text-amber-800 px-1.5 py-0.2 rounded font-bold">
                            TOP
                          </span>
                        )}
                      </div>
                      <div className="text-[11px] text-stone-500 line-clamp-1 mt-0.5">{res.description}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-800 font-semibold text-[10px] border border-emerald-200">
                        {res.category.replace('_', ' ')}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {res.phone && <div className="text-stone-700 font-mono text-[11px]">{res.phone}</div>}
                      <a
                        href={res.url}
                        target="_blank"
                        rel="noreferrer"
                        className="text-[11px] text-emerald-700 hover:underline flex items-center gap-1 mt-0.5"
                      >
                        <span>Visit URL</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right space-x-2">
                      <button
                        onClick={() => handleStartEdit(res)}
                        className="p-1.5 text-stone-600 hover:text-emerald-700 rounded-lg hover:bg-stone-100"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => deleteResource(res.id)}
                        className="p-1.5 text-stone-400 hover:text-rose-600 rounded-lg hover:bg-rose-50"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};
