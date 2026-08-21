import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import { BlogPost, Comment } from '../types';
import { LiveButterfly } from '../components/common/LiveButterfly';
import { ScrollReveal } from '../components/common/ScrollReveal';
import {
  ArrowLeft,
  Calendar,
  Clock,
  Eye,
  Share2,
  Volume2,
  VolumeX,
  MessageSquare,
  Send,
  Tag,
  Sparkles
} from 'lucide-react';
import { SocialShareBar } from '../components/common/SocialShareBar';

export const BlogPostDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { blogPosts, comments, addComment, incrementBlogViews, showToast } = useStore();

  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [commentAuthor, setCommentAuthor] = useState('');
  const [commentEmail, setCommentEmail] = useState('');
  const [commentContent, setCommentContent] = useState('');

  const post = blogPosts.find((p: BlogPost) => p.slug === slug);

  useEffect(() => {
    if (post) {
      incrementBlogViews(post.id);
      window.scrollTo(0, 0);
    }
  }, [slug]);

  if (!post) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-24 text-center space-y-4">
        <h2 className="font-serif text-3xl font-bold text-stone-900">Blog Article Not Found</h2>
        <p className="text-sm text-stone-600">The article you are looking for might have been moved or updated.</p>
        <Link
          to="/blog"
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-brave-700 text-white rounded-xl text-xs font-bold"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Return to Blog Archives</span>
        </Link>
      </div>
    );
  }

  const postComments = comments.filter((c: Comment) => c.postId === post.id && c.approved);
  const relatedPosts = blogPosts.filter((p: BlogPost) => p.id !== post.id && (p.category === post.category || true)).slice(0, 3);

  const handleAudioToggle = () => {
    if (!('speechSynthesis' in window)) {
      showToast('Text-to-speech audio reader is not supported on this browser.', 'info');
      return;
    }

    if (isPlayingAudio) {
      window.speechSynthesis.cancel();
      setIsPlayingAudio(false);
      showToast('Audio paused.', 'info');
    } else {
      const cleanText = post.title + '. ' + post.content.replace(/[*#>_]/g, '');
      const utterance = new SpeechSynthesisUtterance(cleanText);
      utterance.rate = 0.95;
      utterance.pitch = 1.05;
      utterance.onend = () => setIsPlayingAudio(false);
      utterance.onerror = () => setIsPlayingAudio(false);
      window.speechSynthesis.speak(utterance);
      setIsPlayingAudio(true);
      showToast('Listening to article narration 🎧', 'success');
    }
  };

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      showToast('Article link copied to clipboard!', 'success');
    }
  };

  const handleCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentAuthor.trim() || !commentContent.trim()) return;

    addComment(post.id, commentAuthor.trim(), commentContent.trim(), commentEmail.trim() || undefined);
    setCommentAuthor('');
    setCommentEmail('');
    setCommentContent('');
  };

  return (
    <article className="pb-24 space-y-12 overflow-hidden">
      {/* 1. Header Hero with Back Button */}
      <header className="hero-gradient py-12 lg:py-16 border-b border-brave-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <ScrollReveal direction="down" delay={50}>
            <Link
              to="/blog"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-brave-800 hover:text-brave-950 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to All Posts</span>
            </Link>
          </ScrollReveal>

          <div className="space-y-4">
            <ScrollReveal direction="up" delay={100}>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/80 backdrop-blur-sm border border-brave-200 text-brave-900 text-xs font-bold shadow-sm">
                <Sparkles className="w-3.5 h-3.5 text-sunshine-600" />
                <span>{post.category}</span>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="up" delay={200}>
              <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-brave-950 leading-[1.2] tracking-tight">
                {post.title}
              </h1>
            </ScrollReveal>

            <ScrollReveal direction="up" delay={300}>
              <p className="text-base sm:text-lg text-stone-600 leading-relaxed font-serif italic">
                "{post.excerpt}"
              </p>
            </ScrollReveal>

            <ScrollReveal direction="up" delay={400}>
              <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-brave-200/60 text-xs text-stone-600">
                <div className="flex items-center gap-3">
                  <img
                    src={post.author.avatar}
                    alt={post.author.name}
                    className="w-10 h-10 rounded-full object-cover border-2 border-white shadow"
                  />
                  <div>
                    <div className="font-bold text-stone-900">{post.author.name}</div>
                    <div className="text-[11px] text-stone-500">{post.author.role}</div>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-brave-600" /> {post.publishedAt}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-brave-600" /> {post.readTime}
                  </span>
                  <span className="flex items-center gap-1">
                    <Eye className="w-3.5 h-3.5 text-brave-600" /> {post.views}
                  </span>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </header>

      {/* 2. Interactive Tool Bar (Audio player + Share) */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal direction="up" delay={100}>
          <div className="bg-white rounded-2xl p-4 shadow-sm border border-stone-200 flex items-center justify-between flex-wrap gap-4 hover-lift">
            <button
              onClick={handleAudioToggle}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all hover:scale-103 ${
                isPlayingAudio
                  ? 'bg-sunshine-500 text-stone-950 animate-pulse font-bold'
                  : 'bg-brave-50 text-brave-900 hover:bg-brave-100'
              }`}
            >
              {isPlayingAudio ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4 text-sunshine-600" />}
              <span>{isPlayingAudio ? 'Stop Narration' : 'Listen to Article (Audio Reader)'}</span>
            </button>

            <div className="flex items-center gap-2">
              <button
                onClick={handleShare}
                className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-700 text-xs font-semibold transition-all hover:scale-103"
              >
                <Share2 className="w-3.5 h-3.5" />
                <span>Share Article</span>
              </button>
            </div>
          </div>
        </ScrollReveal>
      </div>

      {/* 3. Main Cover Image & Article Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <ScrollReveal direction="zoom" delay={150}>
          <div className="rounded-3xl overflow-hidden shadow-xl aspect-[16/9] bg-stone-100 group">
            <img
              src={post.coverImage}
              alt={post.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
          </div>
        </ScrollReveal>

        {/* Body Content with custom markdown renderer */}
        <ScrollReveal direction="up" delay={200}>
          <div className="bg-white rounded-3xl p-6 sm:p-12 shadow-md border border-stone-100 space-y-6 text-stone-800 leading-relaxed text-base sm:text-lg hover-lift">
            {post.content.split('\n\n').map((paragraph: string, idx: number) => {
              const trimmed = paragraph.trim();

              if (trimmed.startsWith('## ')) {
                return (
                  <h2 key={idx} className="font-serif text-2xl sm:text-3xl font-bold text-stone-900 pt-6 border-b border-brave-100 pb-2">
                    {trimmed.replace('## ', '')}
                  </h2>
                );
              }
              if (trimmed.startsWith('### ')) {
                return (
                  <h3 key={idx} className="font-serif text-xl sm:text-2xl font-bold text-stone-900 pt-4">
                    {trimmed.replace('### ', '')}
                  </h3>
                );
              }
              if (trimmed.startsWith('##### ')) {
                return (
                  <h4 key={idx} className="font-serif text-lg font-bold text-brave-800 italic pt-2">
                    {trimmed.replace('##### ', '')}
                  </h4>
                );
              }
              if (trimmed.startsWith('> ')) {
                return (
                  <blockquote
                    key={idx}
                    className="p-6 my-6 rounded-2xl bg-brave-50/90 border-l-4 border-brave-600 font-serif italic text-lg sm:text-xl text-stone-900 shadow-sm relative overflow-hidden"
                  >
                    <div className="absolute right-4 bottom-2 opacity-20">
                      <LiveButterfly size="sm" variant="gold" flying={false} />
                    </div>
                    {trimmed.replace('> ', '').replace(/[*_]/g, '')}
                  </blockquote>
                );
              }
              if (trimmed.startsWith('- ') || trimmed.startsWith('* ')) {
                const items = trimmed.split('\n').map((line: string) => line.replace(/^[-*]\s*/, ''));
                return (
                  <ul key={idx} className="space-y-2 pl-4 list-disc marker:text-brave-600">
                    {items.map((item: string, i: number) => (
                      <li key={i} className="text-sm sm:text-base text-stone-700">
                        {item.replace(/[*_]/g, '')}
                      </li>
                    ))}
                  </ul>
                );
              }

              return (
                <p key={idx} className="text-stone-700 leading-relaxed text-sm sm:text-base">
                  {trimmed.replace(/[*_]/g, '')}
                </p>
              );
            })}
          </div>
        </ScrollReveal>

        {/* Tags Bar */}
        {post.tags && post.tags.length > 0 && (
          <div className="flex items-center gap-2 flex-wrap text-xs pt-4 border-t border-stone-200">
            <span className="font-bold text-stone-600 flex items-center gap-1">
              <Tag className="w-3.5 h-3.5 text-brave-600" /> Tags:
            </span>
            {post.tags.map((tag: string, i: number) => (
              <span
                key={i}
                className="px-3 py-1 rounded-full bg-brave-50 text-brave-900 font-medium text-[11px] border border-brave-200/50"
              >
                #{tag}
              </span>
            ))}
          </div>
        )}

        {/* Social Sharing & Messaging Bar */}
        <ScrollReveal direction="up" delay={120}>
          <SocialShareBar
            title={post.title}
            description={post.excerpt}
            className="my-6 shadow-sm"
          />
        </ScrollReveal>

        {/* Author Bio Card with Live Butterfly */}
        <ScrollReveal direction="up" delay={150}>
          <div className="bg-gradient-to-r from-brave-50 via-white to-sunshine-50/40 rounded-3xl p-6 sm:p-8 border border-brave-200 flex flex-col sm:flex-row items-center gap-6 shadow-sm hover-lift">
            <img
              src={post.author.avatar}
              alt={post.author.name}
              className="w-20 h-20 rounded-2xl object-cover shadow-md border-2 border-white shrink-0"
            />
            <div className="space-y-2 text-center sm:text-left flex-1">
              <div className="text-xs font-bold uppercase tracking-wider text-brave-700 flex items-center justify-center sm:justify-start gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-sunshine-600" />
                <span>Written with Love By</span>
              </div>
              <h3 className="font-serif text-xl font-bold text-stone-900">{post.author.name}</h3>
              <p className="text-xs text-stone-600 leading-relaxed max-w-xl">
                Chrislene is the founder of Brave Bold Living and the Brave Bold Foundation. A Crohn's survivor, entrepreneur, and mother committed to reminding you that in your quietness, you roar.
              </p>
            </div>
            <div className="shrink-0 hidden sm:block">
              <LiveButterfly size="sm" variant="teal" flying={true} />
            </div>
          </div>
        </ScrollReveal>

        {/* 4. Comments Section */}
        <ScrollReveal direction="up" delay={200}>
          <section className="bg-white rounded-3xl p-6 sm:p-10 shadow-md border border-stone-100 space-y-8 hover-lift">
            <div className="flex items-center justify-between border-b border-stone-100 pb-4">
              <div className="flex items-center gap-2">
                <MessageSquare className="w-5 h-5 text-brave-700" />
                <h3 className="font-serif text-xl font-bold text-stone-900">
                  Community Reflections ({postComments.length})
                </h3>
              </div>
              <span className="text-xs text-stone-500 font-medium">Safe & Encouraging Space</span>
            </div>

            {/* Comment list */}
            <div className="space-y-4">
              {postComments.length === 0 ? (
                <p className="text-xs text-stone-500 italic">
                  Be the first to share an encouraging reflection on this article!
                </p>
              ) : (
                postComments.map((comm: Comment) => (
                  <div
                    key={comm.id}
                    className="p-4 rounded-2xl bg-stone-50 border border-stone-100 space-y-1.5"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-stone-900">{comm.author}</span>
                      <span className="text-[10px] text-stone-400">
                        {new Date(comm.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                    <p className="text-xs text-stone-700 leading-relaxed">{comm.content}</p>
                  </div>
                ))
              )}
            </div>

            {/* Submit Comment Form */}
            <form onSubmit={handleCommentSubmit} className="space-y-4 pt-4 border-t border-stone-100">
              <h4 className="font-serif font-bold text-sm text-stone-900">Leave an Encouraging Reflection</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  required
                  placeholder="Your Name *"
                  value={commentAuthor}
                  onChange={e => setCommentAuthor(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-xs focus:ring-2 focus:ring-brave-400 focus:outline-none"
                />
                <input
                  type="email"
                  placeholder="Your Email (Optional & Private)"
                  value={commentEmail}
                  onChange={e => setCommentEmail(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-xs focus:ring-2 focus:ring-brave-400 focus:outline-none"
                />
              </div>
              <textarea
                required
                rows={3}
                placeholder="What touched your heart in this post? Share your thought or prayer..."
                value={commentContent}
                onChange={e => setCommentContent(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-xs focus:ring-2 focus:ring-brave-400 focus:outline-none"
              />
              <button
                type="submit"
                className="px-6 py-2.5 bg-brave-700 hover:bg-brave-800 text-white rounded-xl text-xs font-bold flex items-center gap-2 shadow-sm transition-all hover:scale-103"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Post Reflection</span>
              </button>
            </form>
          </section>
        </ScrollReveal>

        {/* 5. Related Articles */}
        <section className="space-y-6 pt-8">
          <h3 className="font-serif text-2xl font-bold text-stone-900">
            More Inspiring Stories
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedPosts.map((rel: BlogPost, idx: number) => (
              <ScrollReveal key={rel.id} direction="up" delay={idx * 100}>
                <div
                  className="bg-white rounded-2xl p-4 shadow-sm border border-stone-200 hover:shadow-md hover:border-brave-300 transition-all flex flex-col justify-between space-y-3 hover-lift h-full"
                >
                  <div className="aspect-[16/10] rounded-xl overflow-hidden bg-stone-100">
                    <img src={rel.coverImage} alt={rel.title} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-brave-700 uppercase">{rel.category}</span>
                    <h4 className="font-serif text-sm font-bold text-stone-900 line-clamp-2 mt-1">
                      <Link to={`/blog/${rel.slug}`}>{rel.title}</Link>
                    </h4>
                  </div>
                  <Link
                    to={`/blog/${rel.slug}`}
                    className="text-xs font-bold text-brave-700 hover:underline pt-2 border-t border-stone-100"
                  >
                    Read Story &rarr;
                  </Link>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </section>
      </main>
    </article>
  );
};
