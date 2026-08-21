import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import {
  Globe,
  Bell,
  Sparkles,
  Phone,
  Lock,
  Instagram,
  Youtube,
  Facebook,
  Video,
  Plus,
  Trash2,
  Save,
  Key,
  ExternalLink
} from 'lucide-react';

export const WebsiteSettingsManager: React.FC = () => {
  const {
    siteSettings,
    updateSiteSettings,
    socialPosts,
    addSocialPost,
    deleteSocialPost,
    adminSecurity,
    updateAdminSecurity,
    showToast
  } = useStore();

  const [activeTab, setActiveTab] = useState<'content' | 'social_stream' | 'security'>('content');

  // Content Settings Form
  const [announcementText, setAnnouncementText] = useState(siteSettings.announcementBarText);
  const [announcementLink, setAnnouncementLink] = useState(siteSettings.announcementBarLink);
  const [announcementEnabled, setAnnouncementEnabled] = useState(siteSettings.announcementBarEnabled);
  const [heroHeadline, setHeroHeadline] = useState(siteSettings.heroHeadline);
  const [heroSubheadline, setHeroSubheadline] = useState(siteSettings.heroSubheadline);
  const [founderQuote, setFounderQuote] = useState(siteSettings.founderQuote);
  const [contactPhone, setContactPhone] = useState(siteSettings.contactPhone);
  const [contactEmail, setContactEmail] = useState(siteSettings.contactEmail);
  const [socialInstagram, setSocialInstagram] = useState(siteSettings.socialInstagram);
  const [socialFacebook, setSocialFacebook] = useState(siteSettings.socialFacebook);
  const [socialYouTube, setSocialYouTube] = useState(siteSettings.socialYouTube);
  const [socialTikTok, setSocialTikTok] = useState(siteSettings.socialTikTok);

  // Social Stream New Post Form
  const [isAddingSocial, setIsAddingSocial] = useState(false);
  const [socPlatform, setSocPlatform] = useState<'instagram' | 'youtube' | 'facebook' | 'tiktok'>('instagram');
  const [socHandle, setSocHandle] = useState('@braveboldliving');
  const [socTitle, setSocTitle] = useState('');
  const [socContent, setSocContent] = useState('');
  const [socMediaUrl, setSocMediaUrl] = useState('');
  const [socMediaType, setSocMediaType] = useState<'image' | 'video' | 'reel'>('image');
  const [socPostUrl, setSocPostUrl] = useState('https://instagram.com');

  // Security Form
  const [newPin, setNewPin] = useState(adminSecurity.pin);
  const [recoveryEmail, setRecoveryEmail] = useState(adminSecurity.recoveryEmail);
  const [securityQuestion, setSecurityQuestion] = useState(adminSecurity.securityQuestion);
  const [securityAnswer, setSecurityAnswer] = useState(adminSecurity.securityAnswer);

  const handleSaveContent = (e: React.FormEvent) => {
    e.preventDefault();
    updateSiteSettings({
      announcementBarText: announcementText,
      announcementBarLink: announcementLink,
      announcementBarEnabled: announcementEnabled,
      heroHeadline,
      heroSubheadline,
      founderQuote,
      contactPhone,
      contactEmail,
      socialInstagram,
      socialFacebook,
      socialYouTube,
      socialTikTok
    });
  };

  const handleAddSocial = (e: React.FormEvent) => {
    e.preventDefault();
    if (!socContent || !socMediaUrl) return;

    addSocialPost({
      platform: socPlatform,
      authorHandle: socHandle,
      title: socTitle || undefined,
      content: socContent,
      mediaUrl: socMediaUrl,
      mediaType: socMediaType,
      postUrl: socPostUrl,
      likesCount: Math.floor(100 + Math.random() * 800),
      commentsCount: Math.floor(10 + Math.random() * 50),
      featured: true
    });

    setIsAddingSocial(false);
    setSocTitle('');
    setSocContent('');
    setSocMediaUrl('');
  };

  const handleSaveSecurity = (e: React.FormEvent) => {
    e.preventDefault();
    if (newPin.length < 4) {
      showToast('PIN must be at least 4 digits.', 'error');
      return;
    }
    updateAdminSecurity({
      pin: newPin,
      recoveryEmail,
      securityQuestion,
      securityAnswer
    });
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* Top Header */}
      <div className="bg-white rounded-3xl p-6 border border-stone-200 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="font-serif text-2xl font-bold text-stone-900 flex items-center gap-2">
              <Globe className="w-6 h-6 text-brave-700" />
              <span>Website Content & Social Streams Hub</span>
            </h2>
            <p className="text-xs text-stone-500">
              Customize real-time site headlines, top announcement bar, social media streams, and admin security.
            </p>
          </div>
        </div>

        {/* Tab Toggle */}
        <div className="flex gap-2 p-1 bg-stone-100 rounded-2xl text-xs font-bold w-fit">
          <button
            onClick={() => setActiveTab('content')}
            className={`px-4 py-2 rounded-xl transition-all ${
              activeTab === 'content' ? 'bg-stone-900 text-white shadow' : 'text-stone-700 hover:bg-stone-200'
            }`}
          >
            Website Content & Banner
          </button>
          <button
            onClick={() => setActiveTab('social_stream')}
            className={`px-4 py-2 rounded-xl transition-all ${
              activeTab === 'social_stream' ? 'bg-stone-900 text-white shadow' : 'text-stone-700 hover:bg-stone-200'
            }`}
          >
            Social Media Streams ({socialPosts.length})
          </button>
          <button
            onClick={() => setActiveTab('security')}
            className={`px-4 py-2 rounded-xl transition-all ${
              activeTab === 'security' ? 'bg-stone-900 text-white shadow' : 'text-stone-700 hover:bg-stone-200'
            }`}
          >
            Admin Security & PIN Reset
          </button>
        </div>
      </div>

      {/* 1. Tab: Website Content */}
      {activeTab === 'content' && (
        <form onSubmit={handleSaveContent} className="space-y-6">
          {/* Announcement Bar Section */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200 shadow-sm space-y-4">
            <h3 className="font-serif text-lg font-bold text-stone-900 flex items-center gap-2">
              <Bell className="w-5 h-5 text-sunshine-600" />
              <span>Top Announcement Bar</span>
            </h3>

            <div className="flex items-center gap-2 mb-3">
              <input
                type="checkbox"
                id="enableBar"
                checked={announcementEnabled}
                onChange={e => setAnnouncementEnabled(e.target.checked)}
                className="w-4 h-4 text-brave-600 rounded"
              />
              <label htmlFor="enableBar" className="text-xs font-semibold text-stone-700 cursor-pointer">
                Display Announcement Bar across all pages
              </label>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">Banner Announcement Text</label>
                <input
                  type="text"
                  value={announcementText}
                  onChange={e => setAnnouncementText(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-xs focus:ring-2 focus:ring-brave-400 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">Banner Click Destination URL</label>
                <input
                  type="text"
                  value={announcementLink}
                  onChange={e => setAnnouncementLink(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-xs focus:ring-2 focus:ring-brave-400 focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Hero Headlines & Quotes */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200 shadow-sm space-y-4">
            <h3 className="font-serif text-lg font-bold text-stone-900 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-brave-700" />
              <span>Hero Copy & Founder Statement</span>
            </h3>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">Main Hero Headline</label>
                <input
                  type="text"
                  value={heroHeadline}
                  onChange={e => setHeroHeadline(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-xs font-serif font-bold text-stone-900 focus:ring-2 focus:ring-brave-400 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">Hero Sub-Headline Paragraph</label>
                <textarea
                  rows={2}
                  value={heroSubheadline}
                  onChange={e => setHeroSubheadline(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-xs focus:ring-2 focus:ring-brave-400 focus:outline-none"
                ></textarea>
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">Chrislene's Featured Quote</label>
                <input
                  type="text"
                  value={founderQuote}
                  onChange={e => setFounderQuote(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-xs italic focus:ring-2 focus:ring-brave-400 focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Contact Details & Official Social Accounts */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200 shadow-sm space-y-4">
            <h3 className="font-serif text-lg font-bold text-stone-900 flex items-center gap-2">
              <Phone className="w-5 h-5 text-brave-700" />
              <span>Contact Directory & Official Social Links</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">Phone Number</label>
                <input
                  type="text"
                  value={contactPhone}
                  onChange={e => setContactPhone(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-xs focus:ring-2 focus:ring-brave-400 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">Email Address</label>
                <input
                  type="email"
                  value={contactEmail}
                  onChange={e => setContactEmail(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-xs focus:ring-2 focus:ring-brave-400 focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1 flex items-center gap-1">
                  <Instagram className="w-3.5 h-3.5 text-pink-600" /> Instagram Profile Link
                </label>
                <input
                  type="url"
                  value={socialInstagram}
                  onChange={e => setSocialInstagram(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-xs focus:ring-2 focus:ring-brave-400 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1 flex items-center gap-1">
                  <Youtube className="w-3.5 h-3.5 text-red-600" /> YouTube Channel Link
                </label>
                <input
                  type="url"
                  value={socialYouTube}
                  onChange={e => setSocialYouTube(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-xs focus:ring-2 focus:ring-brave-400 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1 flex items-center gap-1">
                  <Facebook className="w-3.5 h-3.5 text-blue-600" /> Facebook Page Link
                </label>
                <input
                  type="url"
                  value={socialFacebook}
                  onChange={e => setSocialFacebook(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-xs focus:ring-2 focus:ring-brave-400 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1 flex items-center gap-1">
                  <Video className="w-3.5 h-3.5 text-stone-900" /> TikTok Channel Link
                </label>
                <input
                  type="url"
                  value={socialTikTok}
                  onChange={e => setSocialTikTok(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-xs focus:ring-2 focus:ring-brave-400 focus:outline-none"
                />
              </div>
            </div>

            <div className="pt-4 flex justify-end">
              <button
                type="submit"
                className="px-6 py-3 bg-brave-700 hover:bg-brave-800 text-white rounded-xl text-xs font-bold shadow flex items-center gap-2 transition-all hover:scale-105"
              >
                <Save className="w-4 h-4" />
                <span>Save Live Website Settings</span>
              </button>
            </div>
          </div>
        </form>
      )}

      {/* 2. Tab: Social Media Stream Manager */}
      {activeTab === 'social_stream' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="font-serif text-lg font-bold text-stone-900">
              Curated Community Social Posts
            </h3>
            <button
              onClick={() => setIsAddingSocial(true)}
              className="px-4 py-2 bg-brave-700 hover:bg-brave-800 text-white rounded-xl font-bold text-xs flex items-center gap-1.5 shadow"
            >
              <Plus className="w-4 h-4" />
              <span>Embed Social Post</span>
            </button>
          </div>

          {/* Social Posts Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {socialPosts.map(post => (
              <div key={post.id} className="bg-white rounded-3xl overflow-hidden border border-stone-200 shadow-sm flex flex-col justify-between">
                <div>
                  <div className="aspect-[4/3] bg-stone-100 relative">
                    <img src={post.mediaUrl} alt={post.authorHandle} className="w-full h-full object-cover" />
                    <span className="absolute top-2 left-2 px-2.5 py-0.5 rounded-lg bg-white/90 text-stone-900 font-bold text-[10px] uppercase shadow-sm">
                      {post.platform}
                    </span>
                  </div>
                  <div className="p-4 space-y-2">
                    <div className="font-bold text-stone-900 text-xs line-clamp-1">{post.title || post.authorHandle}</div>
                    <p className="text-[11px] text-stone-600 line-clamp-3 leading-relaxed">{post.content}</p>
                  </div>
                </div>

                <div className="p-4 pt-0 border-t border-stone-100 flex items-center justify-between pt-3">
                  <a
                    href={post.postUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[11px] text-brave-700 hover:underline flex items-center gap-1 font-bold"
                  >
                    <span>View Link</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                  <button
                    onClick={() => {
                      if (window.confirm('Remove this social stream card?')) {
                        deleteSocialPost(post.id);
                      }
                    }}
                    className="p-1.5 rounded-lg bg-rose-50 text-rose-700 hover:bg-rose-100 transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Add Social Modal */}
          {isAddingSocial && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/70 backdrop-blur-sm animate-in fade-in">
              <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-stone-200 space-y-4">
                <h3 className="font-serif text-lg font-bold text-stone-900">
                  Embed Social Media Post
                </h3>

                <form onSubmit={handleAddSocial} className="space-y-3">
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-stone-700 mb-1">Platform</label>
                      <select
                        value={socPlatform}
                        onChange={e => setSocPlatform(e.target.value as any)}
                        className="w-full px-3 py-2 rounded-xl border border-stone-300 text-xs bg-white"
                      >
                        <option value="instagram">Instagram</option>
                        <option value="youtube">YouTube</option>
                        <option value="tiktok">TikTok</option>
                        <option value="facebook">Facebook</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-stone-700 mb-1">Handle / Channel</label>
                      <input
                        type="text"
                        value={socHandle}
                        onChange={e => setSocHandle(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl border border-stone-300 text-xs"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-stone-700 mb-1">Post Title / Hook</label>
                    <input
                      type="text"
                      placeholder="e.g. Packing 100 Brave Boxes™ Today! 📦"
                      value={socTitle}
                      onChange={e => setSocTitle(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-stone-300 text-xs"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-stone-700 mb-1">Caption / Snippet *</label>
                    <textarea
                      required
                      rows={3}
                      value={socContent}
                      onChange={e => setSocContent(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-stone-300 text-xs"
                    ></textarea>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-stone-700 mb-1">Thumbnail / Media Image URL *</label>
                    <input
                      type="url"
                      required
                      placeholder="https://images.unsplash.com/..."
                      value={socMediaUrl}
                      onChange={e => setSocMediaUrl(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-stone-300 text-xs"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-stone-700 mb-1">Direct Post / Video Link URL</label>
                    <input
                      type="url"
                      placeholder="https://instagram.com/p/..."
                      value={socPostUrl}
                      onChange={e => setSocPostUrl(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-stone-300 text-xs"
                    />
                  </div>

                  <div className="pt-3 flex justify-end gap-2 border-t border-stone-100">
                    <button
                      type="button"
                      onClick={() => setIsAddingSocial(false)}
                      className="px-4 py-2 text-xs font-semibold text-stone-600 rounded-xl"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-5 py-2 bg-brave-700 hover:bg-brave-800 text-white font-bold text-xs rounded-xl shadow"
                    >
                      Embed Post
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}
        </div>
      )}

      {/* 3. Tab: Admin Security & PIN Reset */}
      {activeTab === 'security' && (
        <form onSubmit={handleSaveSecurity} className="max-w-2xl bg-white rounded-3xl p-6 sm:p-8 border border-stone-200 shadow-sm space-y-6">
          <div>
            <h3 className="font-serif text-xl font-bold text-stone-900 flex items-center gap-2">
              <Lock className="w-5 h-5 text-brave-700" />
              <span>Admin PIN & Recovery Credentials</span>
            </h3>
            <p className="text-xs text-stone-500 mt-1">
              Update your secret Admin PIN and self-service recovery answers.
            </p>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-stone-700 mb-1">
                Admin Access PIN (4-8 digits/characters) *
              </label>
              <input
                type="password"
                required
                value={newPin}
                onChange={e => setNewPin(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-xs font-mono tracking-widest text-stone-900 focus:ring-2 focus:ring-brave-400 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-stone-700 mb-1">
                Authorized Recovery Email *
              </label>
              <input
                type="email"
                required
                value={recoveryEmail}
                onChange={e => setRecoveryEmail(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-xs focus:ring-2 focus:ring-brave-400 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-stone-700 mb-1">
                Security Recovery Question *
              </label>
              <input
                type="text"
                required
                value={securityQuestion}
                onChange={e => setSecurityQuestion(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-xs focus:ring-2 focus:ring-brave-400 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-stone-700 mb-1">
                Security Recovery Answer *
              </label>
              <input
                type="text"
                required
                value={securityAnswer}
                onChange={e => setSecurityAnswer(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-xs focus:ring-2 focus:ring-brave-400 focus:outline-none"
              />
            </div>
          </div>

          <div className="pt-4 flex justify-end border-t border-stone-100">
            <button
              type="submit"
              className="px-6 py-3 bg-stone-900 hover:bg-stone-800 text-white rounded-xl text-xs font-bold shadow flex items-center gap-2 transition-all hover:scale-105"
            >
              <Key className="w-4 h-4 text-sunshine-400" />
              <span>Update Security Credentials</span>
            </button>
          </div>
        </form>
      )}
    </div>
  );
};
