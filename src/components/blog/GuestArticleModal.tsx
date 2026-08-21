import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { BLOG_CATEGORIES } from '../../data/blogs';
import {
  X,
  Send,
  Sparkles,
  FileText,
  User,
  Mail,
  BookOpen,
  Image as ImageIcon,
  CheckCircle2,
  HeartHandshake
} from 'lucide-react';

interface GuestArticleModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const PRESET_COVERS = [
  'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1499209974431-9dddcece7f88?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1470240731273-7821a6eeb6bd?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1518495973542-4542c06a5843?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&w=1200&q=80'
];

export const GuestArticleModal: React.FC<GuestArticleModalProps> = ({
  isOpen,
  onClose
}) => {
  const { submitGuestPost } = useStore();
  const [authorName, setAuthorName] = useState('');
  const [authorEmail, setAuthorEmail] = useState('');
  const [authorBio, setAuthorBio] = useState('');
  const [authorAvatar, setAuthorAvatar] = useState('');
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Faith & Surrender');
  const [readTime, setReadTime] = useState('4 min read');
  const [tags, setTags] = useState('Warrior Story, Hope, Faith');
  const [excerpt, setExcerpt] = useState('');
  const [coverImage, setCoverImage] = useState(PRESET_COVERS[0]);
  const [content, setContent] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !content.trim() || !authorName.trim() || !authorEmail.trim()) {
      return;
    }

    const tagArray = tags
      .split(',')
      .map(t => t.trim().replace(/^#/, ''))
      .filter(Boolean);

    submitGuestPost({
      title,
      authorName,
      authorEmail,
      authorBio: authorBio || 'Community Guest Contributor',
      authorAvatar: authorAvatar || undefined,
      category,
      readTime,
      tags: tagArray,
      excerpt: excerpt || title,
      coverImage: coverImage || PRESET_COVERS[0],
      content
    });

    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    setAuthorName('');
    setAuthorEmail('');
    setAuthorBio('');
    setTitle('');
    setContent('');
    setExcerpt('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-stone-900/75 backdrop-blur-sm" onClick={onClose} />

      <div className="relative bg-white rounded-3xl shadow-2xl max-w-2xl w-full p-6 sm:p-8 overflow-hidden z-10 animate-in zoom-in-95 duration-200">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full text-stone-400 hover:text-stone-700 hover:bg-stone-100 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="text-center py-8 space-y-4">
            <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-inner">
              <CheckCircle2 className="w-9 h-9" />
            </div>
            <h3 className="font-serif text-2xl font-bold text-stone-900">
              Your Article Has Been Received! 🎉
            </h3>
            <p className="text-xs text-stone-600 max-w-md mx-auto leading-relaxed">
              Thank you, <strong>{authorName}</strong>! Our editorial team has queued your piece for review. Once reviewed and approved in the CMS/CRM, your story will be published live to inspire thousands of autoimmune warriors worldwide.
            </p>
            <div className="p-4 bg-stone-50 border border-stone-200 rounded-2xl text-xs text-stone-600 max-w-md mx-auto space-y-1 text-left">
              <div className="flex justify-between">
                <span className="font-semibold text-stone-500">Submitted Title:</span>
                <span className="font-bold text-stone-900 truncate max-w-[200px]">{title}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-semibold text-stone-500">Author Email:</span>
                <span className="text-stone-800">{authorEmail}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-semibold text-stone-500">Review Status:</span>
                <span className="text-amber-600 font-bold">Pending Review in CRM</span>
              </div>
            </div>
            <div className="pt-2">
              <button
                onClick={handleReset}
                className="px-6 py-3 bg-stone-900 hover:bg-stone-800 text-white rounded-xl text-xs font-bold transition-all shadow"
              >
                Back to Blog
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-5">
            {/* Header */}
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-brave-500/15 text-brave-700 flex items-center justify-center">
                <HeartHandshake className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-serif font-bold text-2xl text-stone-900">
                  Submit a Guest Article
                </h3>
                <span className="text-xs text-stone-500 font-medium">
                  Share your faith, testimony, or health journey with the Brave Bold community
                </span>
              </div>
            </div>

            {/* Submission Form */}
            <form onSubmit={handleSubmit} className="space-y-4 max-h-[75vh] overflow-y-auto pr-1 text-xs">
              {/* Author Details Box */}
              <div className="p-4 rounded-2xl bg-stone-50 border border-stone-200/80 space-y-3">
                <div className="flex items-center gap-1.5 font-bold text-stone-800 text-[11px] uppercase tracking-wider">
                  <User className="w-3.5 h-3.5 text-brave-700" />
                  <span>1. Author Information</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block font-semibold text-stone-700 mb-1">Your Full Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Ashley Roberts"
                      value={authorName}
                      onChange={e => setAuthorName(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-stone-300 focus:ring-2 focus:ring-brave-500 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block font-semibold text-stone-700 mb-1">Your Email Address *</label>
                    <input
                      type="email"
                      required
                      placeholder="ashley@example.com"
                      value={authorEmail}
                      onChange={e => setAuthorEmail(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-stone-300 focus:ring-2 focus:ring-brave-500 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-semibold text-stone-700 mb-1">Short Bio / Tagline</label>
                  <input
                    type="text"
                    placeholder="e.g. HS & Crohn's Warrior, Worship Leader & Mother of 2"
                    value={authorBio}
                    onChange={e => setAuthorBio(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-stone-300 focus:ring-2 focus:ring-brave-500 focus:outline-none"
                  />
                </div>
              </div>

              {/* Article Content Details */}
              <div className="p-4 rounded-2xl bg-stone-50 border border-stone-200/80 space-y-3">
                <div className="flex items-center gap-1.5 font-bold text-stone-800 text-[11px] uppercase tracking-wider">
                  <FileText className="w-3.5 h-3.5 text-brave-700" />
                  <span>2. Article Content</span>
                </div>

                <div>
                  <label className="block font-semibold text-stone-700 mb-1">Article Title *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Finding Peace in the Midst of a Chronic Flare"
                    value={title}
                    onChange={e => setTitle(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl border border-stone-300 font-serif text-sm font-bold text-stone-900 focus:ring-2 focus:ring-brave-500 focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block font-semibold text-stone-700 mb-1">Category</label>
                    <select
                      value={category}
                      onChange={e => setCategory(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-stone-300 bg-white focus:ring-2 focus:ring-brave-500 focus:outline-none"
                    >
                      {BLOG_CATEGORIES.map(cat => (
                        <option key={cat} value={cat}>{cat}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block font-semibold text-stone-700 mb-1">Estimated Read Time</label>
                    <input
                      type="text"
                      placeholder="e.g. 4 min read"
                      value={readTime}
                      onChange={e => setReadTime(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-stone-300 focus:ring-2 focus:ring-brave-500 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-semibold text-stone-700 mb-1">Short Excerpt / Teaser</label>
                  <textarea
                    rows={2}
                    placeholder="A brief 1-2 sentence preview to engage readers..."
                    value={excerpt}
                    onChange={e => setExcerpt(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-stone-300 focus:ring-2 focus:ring-brave-500 focus:outline-none"
                  ></textarea>
                </div>

                <div>
                  <label className="block font-semibold text-stone-700 mb-1">Article Body (Markdown supported) *</label>
                  <textarea
                    rows={8}
                    required
                    placeholder="Share your story, encouraging scriptures, lessons learned, or devotional thoughts here..."
                    value={content}
                    onChange={e => setContent(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-stone-300 font-mono text-xs focus:ring-2 focus:ring-brave-500 focus:outline-none"
                  ></textarea>
                </div>

                {/* Preset Cover Picker */}
                <div>
                  <label className="block font-semibold text-stone-700 mb-1.5 flex items-center gap-1">
                    <ImageIcon className="w-3.5 h-3.5 text-brave-700" />
                    <span>Select Cover Photo Preset</span>
                  </label>
                  <div className="grid grid-cols-5 gap-2">
                    {PRESET_COVERS.map((img, i) => (
                      <button
                        type="button"
                        key={i}
                        onClick={() => setCoverImage(img)}
                        className={
                          'aspect-square rounded-xl overflow-hidden border-2 transition-all ' +
                          (coverImage === img ? 'border-brave-600 ring-2 ring-brave-400' : 'border-transparent opacity-70 hover:opacity-100')
                        }
                      >
                        <img src={img} alt="Preset cover" className="w-full h-full object-cover" />
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-gradient-to-r from-brave-700 to-brave-800 hover:from-brave-800 hover:to-brave-900 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg transition-all hover:scale-102"
                >
                  <Send className="w-4 h-4" />
                  <span>Submit Guest Article for Review</span>
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
