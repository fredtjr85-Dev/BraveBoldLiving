import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { MediaItem, EmbedItem } from '../../types';
import {
  Image as ImageIcon,
  Upload,
  Copy,
  Check,
  Video,
  Sparkles,
  Search,
  Plus,
  Edit2,
  Trash2,
  Eye,
  X,
  Save,
  Film
} from 'lucide-react';

const MEDIA_CATEGORIES = [
  'All',
  'Brand',
  'Portraits',
  'Events',
  'Devotionals',
  'Wellness',
  'Foundation',
  'Services',
  'Uploads'
];

export const MediaCenterManager: React.FC = () => {
  const {
    mediaItems,
    addMediaItem,
    updateMediaItem,
    deleteMediaItem,
    embedItems,
    addEmbedItem,
    updateEmbedItem,
    deleteEmbedItem,
    showToast
  } = useStore();

  const [activeTab, setActiveTab] = useState<'media' | 'embeds'>('media');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Asset Create / Edit Modal State
  const [isAssetModalOpen, setIsAssetModalOpen] = useState(false);
  const [editingAsset, setEditingAsset] = useState<MediaItem | null>(null);
  const [assetName, setAssetName] = useState('');
  const [assetUrl, setAssetUrl] = useState('');
  const [assetCategory, setAssetCategory] = useState('Brand');
  const [assetType, setAssetType] = useState<'image' | 'video' | 'audio'>('image');
  const [assetAltText, setAssetAltText] = useState('');
  const [assetCaption, setAssetCaption] = useState('');
  const [assetTags, setAssetTags] = useState('');

  // Embed Create / Edit Modal State
  const [isEmbedModalOpen, setIsEmbedModalOpen] = useState(false);
  const [editingEmbed, setEditingEmbed] = useState<EmbedItem | null>(null);
  const [embedTitle, setEmbedTitle] = useState('');
  const [embedType, setEmbedType] = useState<'youtube' | 'vimeo' | 'spotify' | 'podcast' | 'custom' | 'video_mp4'>('youtube');
  const [embedSourceUrl, setEmbedSourceUrl] = useState('');
  const [embedCode, setEmbedCode] = useState('');
  const [embedCategory, setEmbedCategory] = useState('Devotionals');
  const [embedDescription, setEmbedDescription] = useState('');
  const [embedAspectRatio, setEmbedAspectRatio] = useState<'16:9' | '4:3' | '1:1' | 'podcast'>('16:9');

  // Live Embed Preview Modal State
  const [previewEmbed, setPreviewEmbed] = useState<EmbedItem | null>(null);

  const handleOpenNewAsset = () => {
    setEditingAsset(null);
    setAssetName('');
    setAssetUrl('');
    setAssetCategory('Brand');
    setAssetType('image');
    setAssetAltText('');
    setAssetCaption('');
    setAssetTags('');
    setIsAssetModalOpen(true);
  };

  const handleOpenEditAsset = (item: MediaItem) => {
    setEditingAsset(item);
    setAssetName(item.name);
    setAssetUrl(item.url);
    setAssetCategory(item.category);
    setAssetType(item.type);
    setAssetAltText(item.altText || '');
    setAssetCaption(item.caption || '');
    setAssetTags(item.tags ? item.tags.join(', ') : '');
    setIsAssetModalOpen(true);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const dataUrl = (event.target?.result as string) || '';
      const cleanName = file.name.replace(/\.[^/.]+$/, '');
      if (editingAsset) {
        setAssetUrl(dataUrl);
        showToast('Image replaced. Click Save Changes to update.', 'info');
      } else {
        setAssetName(cleanName);
        setAssetUrl(dataUrl);
        setAssetCategory('Uploads');
        setAssetType(file.type.startsWith('video') ? 'video' : 'image');
        setAssetAltText(cleanName);
        setIsAssetModalOpen(true);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSaveAsset = (e: React.FormEvent) => {
    e.preventDefault();
    if (!assetName.trim() || !assetUrl.trim()) {
      showToast('Asset name and URL are required.', 'error');
      return;
    }

    const tagArray = assetTags
      .split(',')
      .map(t => t.trim().replace(/^#/, ''))
      .filter(Boolean);

    if (editingAsset) {
      updateMediaItem(editingAsset.id, {
        name: assetName.trim(),
        url: assetUrl.trim(),
        category: assetCategory,
        type: assetType,
        altText: assetAltText.trim() || undefined,
        caption: assetCaption.trim() || undefined,
        tags: tagArray
      });
    } else {
      addMediaItem({
        name: assetName.trim(),
        url: assetUrl.trim(),
        category: assetCategory,
        type: assetType,
        altText: assetAltText.trim() || undefined,
        caption: assetCaption.trim() || undefined,
        tags: tagArray
      });
    }

    setIsAssetModalOpen(false);
  };

  const handleCopy = (textToCopy: string, id: string, label: string = 'Asset URL') => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(textToCopy);
      setCopiedId(id);
      showToast(label + ' copied to clipboard!', 'success');
      setTimeout(() => setCopiedId(null), 2500);
    }
  };

  const generateEmbedCode = (type: typeof embedType, url: string) => {
    if (!url.trim()) return '';

    if (type === 'youtube') {
      const match = url.match(/(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|watch\?v=|watch\?.+&v=))([\w-]{11})/);
      const videoId = match ? match[1] : 'dQw4w9WgXcQ';
      return '<iframe class="w-full aspect-video rounded-2xl shadow" src="https://www.youtube.com/embed/' + videoId + '" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>';
    } else if (type === 'vimeo') {
      const match = url.match(/vimeo\.com\/(\d+)/);
      const videoId = match ? match[1] : '76979871';
      return '<iframe class="w-full aspect-video rounded-2xl shadow" src="https://player.vimeo.com/video/' + videoId + '" frameborder="0" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen></iframe>';
    } else if (type === 'spotify') {
      const cleanUrl = url.includes('spotify.com/embed/') ? url : url.replace('spotify.com/', 'spotify.com/embed/');
      return '<iframe class="w-full h-40 rounded-2xl shadow" src="' + cleanUrl + '" frameborder="0" allowtransparency="true" allow="encrypted-media"></iframe>';
    } else if (type === 'video_mp4') {
      return '<video controls class="w-full rounded-2xl shadow"><source src="' + url + '" type="video/mp4" /></video>';
    } else {
      return '<div class="w-full rounded-2xl overflow-hidden shadow"><iframe class="w-full aspect-video" src="' + url + '" frameborder="0" allowfullscreen></iframe></div>';
    }
  };

  const handleOpenNewEmbed = () => {
    setEditingEmbed(null);
    setEmbedTitle('');
    setEmbedType('youtube');
    setEmbedSourceUrl('');
    setEmbedCode('');
    setEmbedCategory('Devotionals');
    setEmbedDescription('');
    setEmbedAspectRatio('16:9');
    setIsEmbedModalOpen(true);
  };

  const handleOpenEditEmbed = (item: EmbedItem) => {
    setEditingEmbed(item);
    setEmbedTitle(item.title);
    setEmbedType(item.embedType);
    setEmbedSourceUrl(item.sourceUrl);
    setEmbedCode(item.embedCode);
    setEmbedCategory(item.category);
    setEmbedDescription(item.description || '');
    setEmbedAspectRatio(item.aspectRatio || '16:9');
    setIsEmbedModalOpen(true);
  };

  const handleSourceUrlChange = (newUrl: string) => {
    setEmbedSourceUrl(newUrl);
    if (!editingEmbed || !embedCode) {
      setEmbedCode(generateEmbedCode(embedType, newUrl));
    }
  };

  const handleEmbedTypeChange = (newType: typeof embedType) => {
    setEmbedType(newType);
    if (embedSourceUrl) {
      setEmbedCode(generateEmbedCode(newType, embedSourceUrl));
    }
  };

  const handleSaveEmbed = (e: React.FormEvent) => {
    e.preventDefault();
    if (!embedTitle.trim() || !embedCode.trim()) {
      showToast('Embed title and code are required.', 'error');
      return;
    }

    if (editingEmbed) {
      updateEmbedItem(editingEmbed.id, {
        title: embedTitle.trim(),
        embedType,
        sourceUrl: embedSourceUrl.trim() || embedTitle,
        embedCode: embedCode.trim(),
        category: embedCategory,
        description: embedDescription.trim() || undefined,
        aspectRatio: embedAspectRatio
      });
    } else {
      addEmbedItem({
        title: embedTitle.trim(),
        embedType,
        sourceUrl: embedSourceUrl.trim() || embedTitle,
        embedCode: embedCode.trim(),
        category: embedCategory,
        description: embedDescription.trim() || undefined,
        aspectRatio: embedAspectRatio
      });
    }

    setIsEmbedModalOpen(false);
  };

  const filteredMedia = mediaItems.filter(m => {
    const matchesSearch =
      m.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (m.tags && m.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase())));
    const matchesCat = selectedCategory === 'All' || m.category.toLowerCase() === selectedCategory.toLowerCase();
    return matchesSearch && matchesCat;
  });

  const filteredEmbeds = embedItems.filter(e =>
    e.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    e.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
    e.embedType.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-8 animate-in fade-in duration-200">
      {/* Top Header */}
      <div className="bg-white rounded-3xl p-6 border border-stone-200 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="font-serif text-2xl font-bold text-stone-900 flex items-center gap-2">
              <ImageIcon className="w-6 h-6 text-brave-700" />
              <span>Media Center & Interactive Embeds</span>
            </h2>
            <p className="text-xs text-stone-500">
              Manage photography, brand emblems, and interactive video/audio embed codes with real-time editing and live previews.
            </p>
          </div>

          <div className="flex items-center gap-2">
            {activeTab === 'media' ? (
              <>
                <button
                  onClick={handleOpenNewAsset}
                  className="px-3.5 py-2.5 bg-stone-100 hover:bg-stone-200 text-stone-800 rounded-xl font-bold text-xs flex items-center gap-1.5 transition-colors"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add by URL</span>
                </button>

                <label className="cursor-pointer px-4 py-2.5 bg-brave-700 hover:bg-brave-800 text-white rounded-xl font-bold text-xs flex items-center gap-1.5 shadow transition-all hover:scale-105">
                  <Upload className="w-4 h-4" />
                  <span>Upload Image File</span>
                  <input type="file" accept="image/*,video/*" onChange={handleFileUpload} className="hidden" />
                </label>
              </>
            ) : (
              <button
                onClick={handleOpenNewEmbed}
                className="px-4 py-2.5 bg-brave-700 hover:bg-brave-800 text-white rounded-xl font-bold text-xs flex items-center gap-1.5 shadow transition-all hover:scale-105"
              >
                <Plus className="w-4 h-4" />
                <span>Create New Embed</span>
              </button>
            )}
          </div>
        </div>

        {/* Tab Toggle */}
        <div className="flex gap-2 p-1 bg-stone-100 rounded-2xl text-xs font-bold w-fit">
          <button
            onClick={() => setActiveTab('media')}
            className={
              'px-4 py-2 rounded-xl transition-all flex items-center gap-2 ' +
              (activeTab === 'media' ? 'bg-stone-900 text-white shadow' : 'text-stone-700 hover:bg-stone-200')
            }
          >
            <ImageIcon className="w-3.5 h-3.5" />
            <span>Media Library ({mediaItems.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('embeds')}
            className={
              'px-4 py-2 rounded-xl transition-all flex items-center gap-2 ' +
              (activeTab === 'embeds' ? 'bg-stone-900 text-white shadow' : 'text-stone-700 hover:bg-stone-200')
            }
          >
            <Video className="w-3.5 h-3.5" />
            <span>Interactive Embeds ({embedItems.length})</span>
          </button>
        </div>

        {/* Search & Category Filter */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-3 pt-1">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-3" />
            <input
              type="text"
              placeholder={activeTab === 'media' ? 'Search media library by file name, category, or tags...' : 'Search saved embeds by title or platform...'}
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 text-xs rounded-xl border border-stone-200 bg-stone-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brave-400"
            />
          </div>

          {activeTab === 'media' && (
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1 sm:pb-0">
              {MEDIA_CATEGORIES.map(cat => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={
                    'px-3 py-1.5 rounded-xl text-[11px] font-bold whitespace-nowrap transition-colors ' +
                    (selectedCategory === cat
                      ? 'bg-brave-700 text-white shadow-sm'
                      : 'bg-stone-100 hover:bg-stone-200 text-stone-700')
                  }
                >
                  {cat}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* 1. Tab: Media Assets Library */}
      {activeTab === 'media' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-serif text-lg font-bold text-stone-900 flex items-center gap-2">
              <span>Photo & Asset Gallery</span>
              <span className="text-xs font-sans text-stone-400 font-normal">({filteredMedia.length} assets)</span>
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filteredMedia.map(m => (
              <div
                key={m.id}
                className="bg-white rounded-2xl overflow-hidden border border-stone-200 shadow-sm group hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="aspect-square bg-stone-50 relative overflow-hidden flex items-center justify-center p-2">
                    <img
                      src={m.url}
                      alt={m.altText || m.name}
                      className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute top-2 left-2 flex flex-wrap gap-1">
                      <span className="px-2 py-0.5 rounded-md bg-stone-900/80 text-white text-[10px] font-bold backdrop-blur-sm shadow-sm">
                        {m.category}
                      </span>
                    </div>

                    <div className="absolute top-2 right-2 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button
                        onClick={() => handleOpenEditAsset(m)}
                        className="p-1.5 rounded-lg bg-white/90 text-stone-800 hover:bg-white shadow hover:scale-110 transition-all"
                        title="Edit Asset Details"
                      >
                        <Edit2 className="w-3.5 h-3.5 text-brave-700" />
                      </button>
                      <button
                        onClick={() => {
                          if (window.confirm('Delete asset "' + m.name + '" from library?')) {
                            deleteMediaItem(m.id);
                          }
                        }}
                        className="p-1.5 rounded-lg bg-rose-500/90 text-white hover:bg-rose-600 shadow hover:scale-110 transition-all"
                        title="Delete Asset"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  <div className="p-3.5 space-y-1.5">
                    <div className="text-xs font-bold text-stone-900 line-clamp-1" title={m.name}>
                      {m.name}
                    </div>

                    {m.caption && (
                      <p className="text-[11px] text-stone-500 line-clamp-2 leading-relaxed">
                        {m.caption}
                      </p>
                    )}

                    {m.tags && m.tags.length > 0 && (
                      <div className="flex flex-wrap gap-1 pt-1">
                        {m.tags.slice(0, 3).map((t, idx) => (
                          <span key={idx} className="text-[9px] font-semibold text-stone-500 bg-stone-100 px-1.5 py-0.5 rounded">
                            #{t}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                <div className="p-3 pt-0 border-t border-stone-100 flex items-center gap-2 pt-2.5">
                  <button
                    onClick={() => handleCopy(m.url, m.id, 'Asset URL')}
                    className="flex-1 py-1.5 px-2 bg-stone-100 hover:bg-stone-200 text-stone-800 rounded-xl text-[11px] font-bold flex items-center justify-center gap-1 transition-colors"
                  >
                    {copiedId === m.id ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedId === m.id ? 'Copied URL!' : 'Copy Asset URL'}</span>
                  </button>

                  <button
                    onClick={() => handleOpenEditAsset(m)}
                    className="p-1.5 rounded-xl text-stone-500 hover:text-brave-800 hover:bg-stone-100 transition-colors"
                    title="Edit Asset"
                  >
                    <Edit2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 2. Tab: Interactive Embeds Manager */}
      {activeTab === 'embeds' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="font-serif text-lg font-bold text-stone-900 flex items-center gap-2">
              <Film className="w-5 h-5 text-brave-700" />
              <span>Interactive Video, Audio & Podcast Embeds</span>
              <span className="text-xs font-sans text-stone-400 font-normal">({filteredEmbeds.length} saved)</span>
            </h3>

            <button
              onClick={handleOpenNewEmbed}
              className="px-4 py-2 bg-brave-700 hover:bg-brave-800 text-white rounded-xl font-bold text-xs flex items-center gap-1.5 shadow"
            >
              <Plus className="w-4 h-4" />
              <span>Generate / Create Embed</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredEmbeds.map(emb => (
              <div
                key={emb.id}
                className="bg-white rounded-3xl overflow-hidden border border-stone-200 shadow-sm flex flex-col justify-between hover:shadow-md transition-all group"
              >
                <div>
                  <div className="p-4 bg-gradient-to-r from-stone-900 via-stone-800 to-stone-900 text-white flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      {emb.embedType === 'youtube' && <span className="px-2.5 py-0.5 rounded-md bg-red-600 text-white text-[10px] font-bold uppercase">YouTube</span>}
                      {emb.embedType === 'vimeo' && <span className="px-2.5 py-0.5 rounded-md bg-sky-500 text-white text-[10px] font-bold uppercase">Vimeo</span>}
                      {emb.embedType === 'spotify' && <span className="px-2.5 py-0.5 rounded-md bg-emerald-600 text-white text-[10px] font-bold uppercase">Spotify</span>}
                      {emb.embedType === 'video_mp4' && <span className="px-2.5 py-0.5 rounded-md bg-purple-600 text-white text-[10px] font-bold uppercase">MP4 Video</span>}
                      {emb.embedType === 'custom' && <span className="px-2.5 py-0.5 rounded-md bg-amber-600 text-white text-[10px] font-bold uppercase">Custom HTML</span>}

                      <span className="text-[11px] text-stone-300 font-medium">{emb.category}</span>
                    </div>

                    <span className="text-[10px] text-stone-400 font-mono">{emb.aspectRatio || '16:9'}</span>
                  </div>

                  <div className="p-5 space-y-3">
                    <h4 className="font-serif font-bold text-base text-stone-900 line-clamp-2">
                      {emb.title}
                    </h4>

                    {emb.description && (
                      <p className="text-xs text-stone-600 line-clamp-2 leading-relaxed">
                        {emb.description}
                      </p>
                    )}

                    <div className="p-2.5 bg-stone-50 rounded-xl border border-stone-200/80 font-mono text-[10px] text-stone-600 truncate">
                      {emb.sourceUrl}
                    </div>
                  </div>
                </div>

                <div className="p-4 border-t border-stone-100 flex items-center justify-between gap-2 bg-stone-50/50">
                  <button
                    onClick={() => setPreviewEmbed(emb)}
                    className="px-3 py-1.5 rounded-xl bg-white border border-stone-200 text-stone-800 hover:text-brave-900 text-xs font-bold shadow-sm flex items-center gap-1.5 transition-all hover:scale-105"
                  >
                    <Eye className="w-3.5 h-3.5 text-brave-600" />
                    <span>Live Preview</span>
                  </button>

                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => handleCopy(emb.embedCode, emb.id, 'Embed code')}
                      className="px-3 py-1.5 bg-stone-900 hover:bg-stone-800 text-white rounded-xl text-xs font-bold shadow-sm flex items-center gap-1 transition-colors"
                      title="Copy Responsive Code"
                    >
                      {copiedId === emb.id ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copiedId === emb.id ? 'Copied!' : 'Copy Code'}</span>
                    </button>

                    <button
                      onClick={() => handleOpenEditEmbed(emb)}
                      className="p-1.5 rounded-xl text-stone-600 hover:bg-stone-200 transition-colors"
                      title="Edit Embed"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>

                    <button
                      onClick={() => {
                        if (window.confirm('Delete embed "' + emb.title + '"?')) {
                          deleteEmbedItem(emb.id);
                        }
                      }}
                      className="p-1.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 transition-colors"
                      title="Delete Embed"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Asset Create & Edit Modal */}
      {isAssetModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/70 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white rounded-3xl max-w-xl w-full max-h-[92vh] overflow-y-auto p-6 sm:p-8 shadow-2xl border border-stone-200 space-y-6">
            <div className="flex items-center justify-between border-b border-stone-100 pb-4">
              <h3 className="font-serif text-xl font-bold text-stone-900 flex items-center gap-2">
                <ImageIcon className="w-5 h-5 text-brave-700" />
                <span>{editingAsset ? 'Edit Media Asset' : 'Add New Media Asset'}</span>
              </h3>
              <button
                onClick={() => setIsAssetModalOpen(false)}
                className="p-2 rounded-xl text-stone-400 hover:text-stone-700 hover:bg-stone-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveAsset} className="space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-stone-700 mb-1">Asset Name / Title *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Brave Bold Living Official Logo"
                  value={assetName}
                  onChange={e => setAssetName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 focus:ring-2 focus:ring-brave-400 focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-semibold text-stone-700 mb-1">Asset Image URL or Path *</label>
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    required
                    placeholder="/logo.png or https://..."
                    value={assetUrl}
                    onChange={e => setAssetUrl(e.target.value)}
                    className="flex-1 px-3.5 py-2.5 rounded-xl border border-stone-300 font-mono focus:ring-2 focus:ring-brave-400 focus:outline-none"
                  />
                  <label className="cursor-pointer px-3.5 py-2.5 bg-stone-100 hover:bg-stone-200 text-stone-800 rounded-xl font-bold flex items-center gap-1 transition-colors whitespace-nowrap">
                    <Upload className="w-3.5 h-3.5" />
                    <span>Upload File</span>
                    <input type="file" accept="image/*,video/*" onChange={handleFileUpload} className="hidden" />
                  </label>
                </div>

                {assetUrl && (
                  <div className="mt-2 aspect-[16/9] max-h-36 rounded-xl overflow-hidden bg-stone-50 border border-stone-200 flex items-center justify-center p-2">
                    <img src={assetUrl} alt="Preview" className="w-full h-full object-contain" />
                  </div>
                )}
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-stone-700 mb-1">Category</label>
                  <select
                    value={assetCategory}
                    onChange={e => setAssetCategory(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white focus:ring-2 focus:ring-brave-400 focus:outline-none"
                  >
                    <option value="Brand">Brand & Logos</option>
                    <option value="Portraits">Portraits</option>
                    <option value="Events">Events</option>
                    <option value="Devotionals">Devotionals</option>
                    <option value="Wellness">Wellness</option>
                    <option value="Foundation">Foundation</option>
                    <option value="Services">Services</option>
                    <option value="Uploads">Uploads</option>
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-stone-700 mb-1">Media Type</label>
                  <select
                    value={assetType}
                    onChange={e => setAssetType(e.target.value as any)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white focus:ring-2 focus:ring-brave-400 focus:outline-none"
                  >
                    <option value="image">Image / Graphic</option>
                    <option value="video">Video Asset</option>
                    <option value="audio">Audio Track</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-semibold text-stone-700 mb-1">Alt Text (For SEO & Accessibility)</label>
                <input
                  type="text"
                  placeholder="e.g. Brave Bold Living Logo emblem with teal butterfly"
                  value={assetAltText}
                  onChange={e => setAssetAltText(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 focus:ring-2 focus:ring-brave-400 focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-semibold text-stone-700 mb-1">Caption / Description</label>
                <textarea
                  rows={2}
                  placeholder="Optional notes or editorial caption..."
                  value={assetCaption}
                  onChange={e => setAssetCaption(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl border border-stone-300 focus:ring-2 focus:ring-brave-400 focus:outline-none"
                ></textarea>
              </div>

              <div>
                <label className="block font-semibold text-stone-700 mb-1">Tags (Comma-separated)</label>
                <input
                  type="text"
                  placeholder="Logo, Brand, Teal, Emblem"
                  value={assetTags}
                  onChange={e => setAssetTags(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl border border-stone-300 focus:ring-2 focus:ring-brave-400 focus:outline-none"
                />
              </div>

              <div className="pt-3 flex items-center justify-end gap-2 border-t border-stone-100">
                <button
                  type="button"
                  onClick={() => setIsAssetModalOpen(false)}
                  className="px-4 py-2 text-stone-600 hover:bg-stone-100 rounded-xl font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-brave-700 hover:bg-brave-800 text-white font-bold rounded-xl shadow flex items-center gap-1.5"
                >
                  <Save className="w-4 h-4" />
                  <span>{editingAsset ? 'Save Asset Changes' : 'Add to Library'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Embed Create & Edit Modal */}
      {isEmbedModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/70 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[92vh] overflow-y-auto p-6 sm:p-8 shadow-2xl border border-stone-200 space-y-6">
            <div className="flex items-center justify-between border-b border-stone-100 pb-4">
              <h3 className="font-serif text-xl font-bold text-stone-900 flex items-center gap-2">
                <Video className="w-5 h-5 text-brave-700" />
                <span>{editingEmbed ? 'Edit Interactive Embed' : 'Create & Generate Embed Code'}</span>
              </h3>
              <button
                onClick={() => setIsEmbedModalOpen(false)}
                className="p-2 rounded-xl text-stone-400 hover:text-stone-700 hover:bg-stone-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveEmbed} className="space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-stone-700 mb-1">Embed Title *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Faith Over Flare™ Devotional Video #4"
                  value={embedTitle}
                  onChange={e => setEmbedTitle(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 font-serif font-bold text-sm focus:ring-2 focus:ring-brave-400 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block font-semibold text-stone-700 mb-1">Platform Type</label>
                  <select
                    value={embedType}
                    onChange={e => handleEmbedTypeChange(e.target.value as any)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white focus:ring-2 focus:ring-brave-400 focus:outline-none"
                  >
                    <option value="youtube">YouTube Video</option>
                    <option value="vimeo">Vimeo Video</option>
                    <option value="spotify">Spotify Episode</option>
                    <option value="video_mp4">Direct MP4 Video</option>
                    <option value="custom">Custom Iframe / HTML</option>
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-stone-700 mb-1">Category</label>
                  <select
                    value={embedCategory}
                    onChange={e => setEmbedCategory(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white focus:ring-2 focus:ring-brave-400 focus:outline-none"
                  >
                    <option value="Devotionals">Devotionals</option>
                    <option value="Podcasts">Podcasts</option>
                    <option value="Foundation">Foundation</option>
                    <option value="Keynotes">Keynotes</option>
                    <option value="Workshops">Workshops</option>
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-stone-700 mb-1">Aspect Ratio</label>
                  <select
                    value={embedAspectRatio}
                    onChange={e => setEmbedAspectRatio(e.target.value as any)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white focus:ring-2 focus:ring-brave-400 focus:outline-none"
                  >
                    <option value="16:9">16:9 Widescreen</option>
                    <option value="4:3">4:3 Standard</option>
                    <option value="1:1">1:1 Square</option>
                    <option value="podcast">Podcast Player</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-semibold text-stone-700 mb-1">Source URL *</label>
                <div className="flex gap-2">
                  <input
                    type="url"
                    required
                    placeholder="https://www.youtube.com/watch?v=... or Spotify link"
                    value={embedSourceUrl}
                    onChange={e => handleSourceUrlChange(e.target.value)}
                    className="flex-1 px-3.5 py-2.5 rounded-xl border border-stone-300 font-mono focus:ring-2 focus:ring-brave-400 focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setEmbedCode(generateEmbedCode(embedType, embedSourceUrl))}
                    className="px-3.5 py-2.5 bg-stone-100 hover:bg-stone-200 text-stone-800 rounded-xl font-bold flex items-center gap-1 transition-colors"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-sunshine-600" />
                    <span>Regen</span>
                  </button>
                </div>
              </div>

              <div>
                <label className="block font-semibold text-stone-700 mb-1 flex items-center justify-between">
                  <span>Responsive Embed HTML Code *</span>
                  <span className="text-[10px] text-stone-400 font-mono">Editable iframe markup</span>
                </label>
                <textarea
                  rows={4}
                  required
                  value={embedCode}
                  onChange={e => setEmbedCode(e.target.value)}
                  className="w-full p-3 rounded-xl border border-stone-300 font-mono text-[11px] leading-relaxed focus:ring-2 focus:ring-brave-400 focus:outline-none bg-stone-50"
                ></textarea>
              </div>

              <div>
                <label className="block font-semibold text-stone-700 mb-1">Description / Summary</label>
                <textarea
                  rows={2}
                  placeholder="Details about what viewers or listeners will learn..."
                  value={embedDescription}
                  onChange={e => setEmbedDescription(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl border border-stone-300 focus:ring-2 focus:ring-brave-400 focus:outline-none"
                ></textarea>
              </div>

              <div className="pt-3 flex items-center justify-end gap-2 border-t border-stone-100">
                <button
                  type="button"
                  onClick={() => setIsEmbedModalOpen(false)}
                  className="px-4 py-2 text-stone-600 hover:bg-stone-100 rounded-xl font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-brave-700 hover:bg-brave-800 text-white font-bold rounded-xl shadow flex items-center gap-1.5"
                >
                  <Save className="w-4 h-4" />
                  <span>{editingEmbed ? 'Save Embed Changes' : 'Save New Embed'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Live Interactive Embed Preview Modal */}
      {previewEmbed && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/80 backdrop-blur-md animate-in fade-in">
          <div className="bg-white rounded-3xl max-w-3xl w-full p-6 sm:p-8 shadow-2xl border border-stone-200 space-y-4">
            <div className="flex items-center justify-between border-b border-stone-100 pb-3">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-brave-700">
                  Live Interactive Embed Preview
                </span>
                <h3 className="font-serif text-xl font-bold text-stone-900 mt-0.5">
                  {previewEmbed.title}
                </h3>
              </div>
              <button
                onClick={() => setPreviewEmbed(null)}
                className="p-2 rounded-xl text-stone-400 hover:text-stone-700 hover:bg-stone-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Rendered Embed Preview Box */}
            <div
              className="rounded-2xl overflow-hidden bg-stone-950 p-2 sm:p-4 flex items-center justify-center min-h-[260px]"
              dangerouslySetInnerHTML={{ __html: previewEmbed.embedCode }}
            />

            {previewEmbed.description && (
              <p className="text-xs text-stone-600 leading-relaxed">
                {previewEmbed.description}
              </p>
            )}

            <div className="flex items-center justify-between pt-2 border-t border-stone-100">
              <button
                onClick={() => handleCopy(previewEmbed.embedCode, previewEmbed.id, 'Embed code')}
                className="px-4 py-2 bg-stone-900 hover:bg-stone-800 text-white rounded-xl text-xs font-bold shadow flex items-center gap-1.5"
              >
                <Copy className="w-3.5 h-3.5" />
                <span>Copy Embed Code</span>
              </button>

              <button
                onClick={() => setPreviewEmbed(null)}
                className="px-4 py-2 bg-stone-100 hover:bg-stone-200 text-stone-700 rounded-xl text-xs font-semibold"
              >
                Close Preview
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
