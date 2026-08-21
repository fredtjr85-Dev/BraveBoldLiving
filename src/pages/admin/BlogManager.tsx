import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { BlogPost, GuestPostSubmission } from '../../types';
import { BLOG_CATEGORIES } from '../../data/blogs';
import { AIService } from '../../services/aiService';
import {
  Plus,
  Edit2,
  Trash2,
  Eye,
  Sparkles,
  Save,
  X,
  CheckCircle2,
  ArrowLeft,
  FileText,
  RefreshCw,
  Clock
} from 'lucide-react';

export const BlogManager: React.FC = () => {
  const {
    blogPosts,
    addBlogPost,
    updateBlogPost,
    deleteBlogPost,
    guestPosts,
    approveGuestPost,
    rejectGuestPost,
    requestRevisionGuestPost,
    deleteGuestPost,
    showToast
  } = useStore();

  const [activeTab, setActiveTab] = useState<'published' | 'guest_queue'>('published');
  const [editingPost, setEditingPost] = useState<BlogPost | null>(null);
  const [selectedGuestPost, setSelectedGuestPost] = useState<GuestPostSubmission | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const [isAiDrafting, setIsAiDrafting] = useState(false);
  const [revisionNote, setRevisionNote] = useState('');

  // Form State
  const [title, setTitle] = useState('');
  const [slug, setSlug] = useState('');
  const [excerpt, setExcerpt] = useState('');
  const [category, setCategory] = useState('Faith & Surrender');
  const [coverImage, setCoverImage] = useState('https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=1200&q=80');
  const [readTime, setReadTime] = useState('3 min read');
  const [tags, setTags] = useState('Faith, Courage, ChronicStrength');
  const [content, setContent] = useState('');
  const [previewMode, setPreviewMode] = useState(false);

  const pendingGuestCount = guestPosts.filter(g => g.status === 'pending').length;

  const handleStartCreate = () => {
    setEditingPost(null);
    setTitle('');
    setSlug('');
    setExcerpt('');
    setCategory('Faith & Surrender');
    setCoverImage('https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=1200&q=80');
    setReadTime('3 min read');
    setTags('Faith, Courage, ChronicStrength');
    setContent('');
    setIsCreating(true);
  };

  const handleStartEdit = (post: BlogPost) => {
    setEditingPost(post);
    setTitle(post.title);
    setSlug(post.slug);
    setExcerpt(post.excerpt);
    setCategory(post.category);
    setCoverImage(post.coverImage);
    setReadTime(post.readTime);
    setTags(post.tags ? post.tags.join(', ') : '');
    setContent(post.content);
    setIsCreating(true);
  };

  const handleAiAutoDraft = async () => {
    if (!title.trim()) {
      showToast('Please enter an article title or topic prompt first!', 'info');
      return;
    }
    setIsAiDrafting(true);
    try {
      const generated = await AIService.generateAdminContent('draft_blog', { topic: title });
      setContent(generated);
      if (!excerpt) {
        setExcerpt('An inspirational reflection on "' + title + '" reminding you to walk boldly in faith and courage.');
      }
      showToast('AI draft generated in Chrislene’s voice!', 'success');
    } catch (e) {
      console.error(e);
    } finally {
      setIsAiDrafting(false);
    }
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;

    const generatedSlug = slug.trim()
      ? slug.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-')
      : title.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-');

    const tagArray = tags
      .split(',')
      .map(t => t.trim().replace(/^#/, ''))
      .filter(Boolean);

    if (editingPost) {
      updateBlogPost(editingPost.id, {
        title,
        slug: generatedSlug,
        excerpt,
        category,
        coverImage,
        readTime,
        tags: tagArray,
        content
      });
    } else {
      addBlogPost({
        title,
        slug: generatedSlug,
        excerpt,
        category,
        coverImage,
        readTime,
        tags: tagArray,
        content,
        publishedAt: new Date().toISOString().slice(0, 10),
        author: {
          name: 'Chrislene Terilus',
          role: 'Founder, Brave Bold Living & Foundation',
          avatar: '/chrislene-portrait.jpg'
        }
      });
    }

    setIsCreating(false);
  };

  if (isCreating) {
    return (
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200 shadow-sm space-y-6 animate-in fade-in duration-200">
        {/* Editor Top Bar */}
        <div className="flex items-center justify-between border-b border-stone-200 pb-4">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsCreating(false)}
              className="p-2 rounded-xl text-stone-500 hover:text-stone-900 hover:bg-stone-100 transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <h2 className="font-serif text-xl font-bold text-stone-900">
              {editingPost ? 'Edit Blog Article' : 'Write New Blog Article'}
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setPreviewMode(!previewMode)}
              className="px-3.5 py-2 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-700 text-xs font-semibold flex items-center gap-1.5 transition-colors"
            >
              <Eye className="w-4 h-4" />
              <span>{previewMode ? 'Edit Mode' : 'Preview'}</span>
            </button>

            <button
              type="button"
              onClick={handleAiAutoDraft}
              disabled={isAiDrafting}
              className="px-3.5 py-2 rounded-xl bg-brave-50 hover:bg-brave-100 text-brave-900 text-xs font-bold border border-brave-200 flex items-center gap-1.5 transition-all hover:scale-105"
            >
              <Sparkles className="w-4 h-4 text-sunshine-600 animate-pulse" />
              <span>{isAiDrafting ? 'Drafting...' : 'AI Auto-Draft'}</span>
            </button>
          </div>
        </div>

        {/* Editor Form */}
        <form onSubmit={handleSave} className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">
                  Article Title *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. When the Waiting Room Becomes Holy Ground"
                  value={title}
                  onChange={e => setTitle(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-stone-300 font-serif text-base font-bold text-stone-900 focus:ring-2 focus:ring-brave-400 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">
                  URL Slug (Auto-generated if empty)
                </label>
                <input
                  type="text"
                  placeholder="when-the-waiting-room-becomes-holy-ground"
                  value={slug}
                  onChange={e => setSlug(e.target.value)}
                  className="w-full px-4 py-2 text-xs font-mono rounded-xl border border-stone-200 text-stone-600 focus:ring-2 focus:ring-brave-400 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">
                  Excerpt / Summary (Appears in article cards)
                </label>
                <textarea
                  rows={2}
                  placeholder="A short teaser summary of this devotional or article..."
                  value={excerpt}
                  onChange={e => setExcerpt(e.target.value)}
                  className="w-full px-4 py-2 text-xs rounded-xl border border-stone-300 focus:ring-2 focus:ring-brave-400 focus:outline-none"
                ></textarea>
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">
                  Article Content (Supports markdown, ## headings) *
                </label>
                {previewMode ? (
                  <div className="p-6 bg-stone-50 border border-stone-200 rounded-2xl min-h-[300px] prose prose-stone text-xs leading-relaxed">
                    {content ? (
                      content.split('\n\n').map((block, i) => (
                        <p key={i} className="mb-2 whitespace-pre-wrap">{block}</p>
                      ))
                    ) : (
                      <span className="text-stone-400 italic">No content typed yet...</span>
                    )}
                  </div>
                ) : (
                  <textarea
                    rows={14}
                    required
                    placeholder="Write your article content here in markdown format..."
                    value={content}
                    onChange={e => setContent(e.target.value)}
                    className="w-full p-4 text-xs font-mono rounded-xl border border-stone-300 focus:ring-2 focus:ring-brave-400 focus:outline-none leading-relaxed"
                  ></textarea>
                )}
              </div>
            </div>

            {/* Sidebar Meta Settings */}
            <div className="space-y-4 bg-stone-50 p-5 rounded-2xl border border-stone-200/80">
              <h3 className="font-serif font-bold text-sm text-stone-900">
                Publishing Details
              </h3>

              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">Category</label>
                <select
                  value={category}
                  onChange={e => setCategory(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-stone-300 bg-white focus:ring-2 focus:ring-brave-400 focus:outline-none"
                >
                  {BLOG_CATEGORIES.map(c => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">Tags (Comma-separated)</label>
                <input
                  type="text"
                  placeholder="Faith, ChronicIllness, Hope"
                  value={tags}
                  onChange={e => setTags(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-stone-300 bg-white focus:ring-2 focus:ring-brave-400 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">Estimated Read Time</label>
                <input
                  type="text"
                  placeholder="4 min read"
                  value={readTime}
                  onChange={e => setReadTime(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-stone-300 bg-white focus:ring-2 focus:ring-brave-400 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">Cover Image URL</label>
                <input
                  type="url"
                  value={coverImage}
                  onChange={e => setCoverImage(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-stone-300 bg-white focus:ring-2 focus:ring-brave-400 focus:outline-none mb-2"
                />
                {coverImage && (
                  <img src={coverImage} alt="Cover Preview" className="w-full h-24 object-cover rounded-xl border border-stone-200" />
                )}
              </div>

              <div className="pt-4 border-t border-stone-200">
                <button
                  type="submit"
                  className="w-full py-3 bg-brave-700 hover:bg-brave-800 text-white font-bold text-xs uppercase tracking-wider rounded-xl shadow transition-all hover:scale-105 flex items-center justify-center gap-2"
                >
                  <Save className="w-4 h-4" />
                  <span>{editingPost ? 'Save Updates' : 'Publish Article Live'}</span>
                </button>
              </div>
            </div>
          </div>
        </form>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* Header & Tabs */}
      <div className="bg-white rounded-3xl p-6 border border-stone-200 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="font-serif text-2xl font-bold text-stone-900 flex items-center gap-2">
              <FileText className="w-6 h-6 text-brave-700" />
              <span>Blog & Guest Contributors Hub</span>
            </h2>
            <p className="text-xs text-stone-500">
              Manage articles, review guest blogger submissions, approve stories, and auto-generate AI devotions.
            </p>
          </div>

          <button
            onClick={handleStartCreate}
            className="px-4 py-2.5 bg-brave-700 hover:bg-brave-800 text-white rounded-xl font-bold text-xs flex items-center gap-1.5 shadow transition-all hover:scale-105"
          >
            <Plus className="w-4 h-4" />
            <span>Write New Article</span>
          </button>
        </div>

        {/* Tab Toggle */}
        <div className="flex gap-2 p-1 bg-stone-100 rounded-2xl text-xs font-bold w-fit">
          <button
            onClick={() => setActiveTab('published')}
            className={
              'px-4 py-2 rounded-xl transition-all ' +
              (activeTab === 'published' ? 'bg-stone-900 text-white shadow' : 'text-stone-700 hover:bg-stone-200')
            }
          >
            Published Articles ({blogPosts.length})
          </button>

          <button
            onClick={() => setActiveTab('guest_queue')}
            className={
              'px-4 py-2 rounded-xl transition-all flex items-center gap-2 ' +
              (activeTab === 'guest_queue' ? 'bg-stone-900 text-white shadow' : 'text-stone-700 hover:bg-stone-200')
            }
          >
            <span>Guest Submissions Queue ({guestPosts.length})</span>
            {pendingGuestCount > 0 && (
              <span className="px-2 py-0.5 rounded-full bg-sunshine-500 text-stone-950 font-bold text-[10px] animate-pulse">
                {pendingGuestCount} Pending
              </span>
            )}
          </button>
        </div>
      </div>

      {/* 1. Tab: Published Blog Posts */}
      {activeTab === 'published' && (
        <div className="bg-white rounded-3xl overflow-hidden border border-stone-200 shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-stone-50 border-b border-stone-200 text-stone-500 font-bold uppercase tracking-wider">
                <tr>
                  <th className="px-6 py-4">Article Title & Category</th>
                  <th className="px-6 py-4">Author</th>
                  <th className="px-6 py-4">Published Date</th>
                  <th className="px-6 py-4">Views & Comments</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {blogPosts.map(post => (
                  <tr key={post.id} className="hover:bg-stone-50/60 transition-colors">
                    <td className="px-6 py-4">
                      <div className="font-bold text-stone-900 text-sm line-clamp-1">{post.title}</div>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-brave-100 text-brave-800">
                          {post.category}
                        </span>
                        <span className="text-[10px] text-stone-400 font-mono">/{post.slug}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="font-medium text-stone-800">{post.author.name}</div>
                      <div className="text-[10px] text-stone-400 line-clamp-1">{post.author.role}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-stone-500 font-medium">
                      {post.publishedAt}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-stone-500">
                      <div className="flex items-center gap-3 text-[11px] font-semibold">
                        <span>👁️ {post.views} views</span>
                        <span>💬 {post.commentsCount || 0} comments</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right space-x-2">
                      <button
                        onClick={() => handleStartEdit(post)}
                        className="p-1.5 rounded-lg bg-stone-100 hover:bg-stone-200 text-stone-700 transition-colors"
                        title="Edit Article"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => {
                          if (window.confirm('Delete article "' + post.title + '"?')) {
                            deleteBlogPost(post.id);
                          }
                        }}
                        className="p-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 transition-colors"
                        title="Delete Article"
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
      )}

      {/* 2. Tab: Guest Submissions Queue */}
      {activeTab === 'guest_queue' && (
        <div className="bg-white rounded-3xl overflow-hidden border border-stone-200 shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-stone-50 border-b border-stone-200 text-stone-500 font-bold uppercase tracking-wider">
                <tr>
                  <th className="px-6 py-4">Submitted Article & Category</th>
                  <th className="px-6 py-4">Guest Author</th>
                  <th className="px-6 py-4">Submission Status</th>
                  <th className="px-6 py-4">Submitted Date</th>
                  <th className="px-6 py-4 text-right">Review & Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {guestPosts.map(guest => (
                  <tr key={guest.id} className="hover:bg-stone-50/60 transition-colors">
                    <td className="px-6 py-4 max-w-sm">
                      <div className="font-bold text-stone-900 text-sm line-clamp-1">{guest.title}</div>
                      <span className="inline-block mt-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-brave-50 text-brave-800 border border-brave-200">
                        {guest.category}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="font-bold text-stone-900">{guest.authorName}</div>
                      <div className="text-[11px] text-stone-500">{guest.authorEmail}</div>
                      <div className="text-[10px] text-stone-400 line-clamp-1">{guest.authorBio}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span
                        className={
                          'inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-1 rounded-xl border ' +
                          (guest.status === 'pending'
                            ? 'bg-amber-50 text-amber-800 border-amber-200'
                            : guest.status === 'approved'
                            ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                            : guest.status === 'revision_requested'
                            ? 'bg-blue-50 text-blue-800 border-blue-200'
                            : 'bg-rose-50 text-rose-800 border-rose-200')
                        }
                      >
                        {guest.status === 'pending' && <Clock className="w-3 h-3" />}
                        {guest.status === 'approved' && <CheckCircle2 className="w-3 h-3" />}
                        {guest.status === 'revision_requested' && <RefreshCw className="w-3 h-3" />}
                        {guest.status === 'rejected' && <X className="w-3 h-3" />}
                        <span className="capitalize">{guest.status.replace('_', ' ')}</span>
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-stone-500 font-medium">
                      {new Date(guest.submittedAt).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right space-x-2">
                      <button
                        onClick={() => {
                          setSelectedGuestPost(guest);
                          setRevisionNote(guest.adminNotes || '');
                        }}
                        className="px-3.5 py-1.5 bg-stone-900 hover:bg-stone-800 text-white rounded-xl text-xs font-semibold shadow-sm transition-colors"
                      >
                        Review Article
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Guest Post Review Modal */}
      {selectedGuestPost && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/70 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white rounded-3xl max-w-3xl w-full max-h-[92vh] overflow-y-auto p-6 sm:p-8 shadow-2xl border border-stone-200 space-y-6">
            <div className="flex items-start justify-between border-b border-stone-100 pb-4">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-brave-700">
                  Guest Post Editorial Review
                </span>
                <h3 className="font-serif text-2xl font-bold text-stone-900 mt-1">
                  {selectedGuestPost.title}
                </h3>
              </div>
              <button
                onClick={() => setSelectedGuestPost(null)}
                className="p-2 rounded-xl text-stone-400 hover:text-stone-700 hover:bg-stone-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Author details box */}
            <div className="bg-stone-50 rounded-2xl p-4 border border-stone-200/80 flex items-center gap-4">
              {selectedGuestPost.authorAvatar ? (
                <img
                  src={selectedGuestPost.authorAvatar}
                  alt={selectedGuestPost.authorName}
                  className="w-12 h-12 rounded-full object-cover border border-stone-200"
                />
              ) : (
                <div className="w-12 h-12 rounded-full bg-brave-100 text-brave-800 font-bold flex items-center justify-center">
                  {selectedGuestPost.authorName.charAt(0)}
                </div>
              )}
              <div className="space-y-0.5">
                <div className="font-bold text-sm text-stone-900">{selectedGuestPost.authorName}</div>
                <div className="text-xs text-stone-500">{selectedGuestPost.authorEmail}</div>
                <div className="text-[11px] text-stone-600 italic">{selectedGuestPost.authorBio}</div>
              </div>
            </div>

            {/* Article Content Preview */}
            <div className="space-y-2">
              <div className="text-xs font-bold text-stone-700 uppercase tracking-wider">Submitted Article Body:</div>
              <div className="p-5 bg-stone-50 border border-stone-200 rounded-2xl max-h-72 overflow-y-auto text-xs leading-relaxed font-mono whitespace-pre-wrap">
                {selectedGuestPost.content}
              </div>
            </div>

            {/* Review Notes */}
            <div>
              <label className="block text-xs font-semibold text-stone-700 mb-1">
                Editorial Feedback / Revision Notes
              </label>
              <textarea
                rows={2}
                placeholder="Optional notes for the contributor..."
                value={revisionNote}
                onChange={e => setRevisionNote(e.target.value)}
                className="w-full px-3.5 py-2 text-xs rounded-xl border border-stone-300 focus:ring-2 focus:ring-brave-400 focus:outline-none"
              ></textarea>
            </div>

            {/* Actions Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-stone-100">
              <button
                onClick={() => {
                  if (window.confirm('Delete this guest submission?')) {
                    deleteGuestPost(selectedGuestPost.id);
                    setSelectedGuestPost(null);
                  }
                }}
                className="px-3.5 py-2 text-xs font-bold text-rose-600 hover:bg-rose-50 rounded-xl"
              >
                Delete Submission
              </button>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    rejectGuestPost(selectedGuestPost.id, revisionNote);
                    setSelectedGuestPost(null);
                  }}
                  className="px-4 py-2.5 rounded-xl border border-stone-300 text-stone-700 hover:bg-stone-100 font-bold text-xs"
                >
                  Reject
                </button>

                <button
                  onClick={() => {
                    requestRevisionGuestPost(selectedGuestPost.id, revisionNote);
                    setSelectedGuestPost(null);
                  }}
                  className="px-4 py-2.5 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-800 font-bold text-xs border border-blue-200"
                >
                  Request Revisions
                </button>

                <button
                  onClick={() => {
                    approveGuestPost(selectedGuestPost.id);
                    setSelectedGuestPost(null);
                  }}
                  className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800 text-white font-bold text-xs uppercase tracking-wider shadow-md shadow-emerald-700/20 flex items-center gap-1.5 transition-all hover:scale-105"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Approve & Publish to Blog</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
