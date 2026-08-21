import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import { BLOG_CATEGORIES } from '../data/blogs';
import { BlogPost } from '../types';
import { LiveButterfly } from '../components/common/LiveButterfly';
import { ScrollReveal } from '../components/common/ScrollReveal';
import { AmbientFloatingButterflies } from '../components/common/AmbientFloatingButterflies';
import { Search, Sparkles, ArrowRight, BookOpen, Eye, MessageSquare, Tag, PenSquare } from 'lucide-react';
import { GuestArticleModal } from '../components/blog/GuestArticleModal';

export const BlogPage: React.FC = () => {
  const { blogPosts } = useStore();
  const [selectedCategory, setSelectedCategory] = useState('All Posts');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [isGuestModalOpen, setIsGuestModalOpen] = useState(false);

  // Extract all unique tags
  const allTags: string[] = Array.from(new Set(blogPosts.flatMap(p => p.tags || [])));

  const filteredPosts = blogPosts.filter((post: BlogPost) => {
    const matchesCategory =
      selectedCategory === 'All Posts' || post.category === selectedCategory;
    const matchesSearch =
      !searchQuery ||
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.content.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesTag = !selectedTag || (post.tags && post.tags.includes(selectedTag));

    return matchesCategory && matchesSearch && matchesTag;
  });

  return (
    <div className="space-y-12 pb-20 overflow-hidden">
      {/* 1. Header Hero */}
      <section className="hero-gradient py-16 border-b border-brave-100 relative">
        <AmbientFloatingButterflies count={2} />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-3">
              <ScrollReveal direction="up" delay={50}>
                <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-brave-100 text-brave-900 text-xs font-semibold uppercase tracking-wider border border-brave-300/60 shadow-sm">
                  <BookOpen className="w-3.5 h-3.5 text-brave-700" />
                  <span>The Brave Bold Living Archives</span>
                </div>
              </ScrollReveal>

              <ScrollReveal direction="up" delay={150}>
                <h1 className="font-serif text-4xl sm:text-5xl font-bold text-stone-900 tracking-tight">
                  Heartfelt Stories, Faith & Courage
                </h1>
              </ScrollReveal>

              <ScrollReveal direction="up" delay={250}>
                <p className="text-sm sm:text-base text-stone-600 leading-relaxed">
                  Reflections on living boldly with chronic illness, motherhood, faith in the waiting room, and finding your quiet strength.
                </p>
              </ScrollReveal>
            </div>

            <ScrollReveal direction="left" delay={200}>
              <button
                onClick={() => setIsGuestModalOpen(true)}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-gradient-to-r from-brave-700 to-brave-800 hover:from-brave-800 hover:to-brave-900 text-white font-bold text-xs shadow-lg shadow-brave-700/20 transition-all hover:scale-105 active:scale-95 self-start md:self-auto"
              >
                <PenSquare className="w-4 h-4 text-sunshine-300" />
                <span>Submit Guest Article</span>
              </button>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Guest Article Submission Modal */}
      <GuestArticleModal
        isOpen={isGuestModalOpen}
        onClose={() => setIsGuestModalOpen(false)}
      />

      {/* 2. Filter & Search Toolbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <ScrollReveal direction="up" delay={100}>
          <div className="flex flex-col lg:flex-row gap-4 items-stretch lg:items-center justify-between">
            {/* Categories Horizontal Scroll */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-2 lg:pb-0 no-scrollbar">
              {BLOG_CATEGORIES.map((cat: string) => (
                <button
                  key={cat}
                  onClick={() => {
                    setSelectedCategory(cat);
                    setSelectedTag(null);
                  }}
                  className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                    selectedCategory === cat && !selectedTag
                      ? 'bg-brave-700 text-white shadow-md'
                      : 'bg-stone-100 hover:bg-stone-200 text-stone-700'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Search Input */}
            <div className="relative min-w-[280px]">
              <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-3" />
              <input
                type="text"
                placeholder="Search posts by keyword..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-stone-300 bg-white text-xs text-stone-900 focus:outline-none focus:ring-2 focus:ring-brave-400 shadow-sm"
              />
            </div>
          </div>

          {/* Tag Cloud */}
          {allTags.length > 0 && (
            <div className="flex items-center gap-1.5 flex-wrap text-xs pt-3">
              <span className="font-bold text-stone-700 mr-1 flex items-center gap-1">
                <Tag className="w-3 h-3 text-brave-600" /> Tags:
              </span>
              {selectedTag && (
                <button
                  onClick={() => setSelectedTag(null)}
                  className="px-2.5 py-0.5 rounded-full bg-rose-100 text-rose-800 font-semibold text-[11px] hover:bg-rose-200"
                >
                  Clear Tag Filter ✕
                </button>
              )}
              {allTags.slice(0, 10).map((tag: string) => (
                <button
                  key={tag}
                  onClick={() => setSelectedTag(tag === selectedTag ? null : tag)}
                  className={`px-2.5 py-1 rounded-full text-[11px] font-medium border transition-colors ${
                    selectedTag === tag
                      ? 'bg-brave-700 text-white border-brave-700'
                      : 'bg-white text-stone-700 border-stone-200 hover:border-brave-300 hover:text-brave-800'
                  }`}
                >
                  #{tag}
                </button>
              ))}
            </div>
          )}
        </ScrollReveal>
      </div>

      {/* 3. Blog Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {filteredPosts.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-3xl border border-stone-200 space-y-3">
            <BookOpen className="w-12 h-12 text-stone-400 mx-auto" />
            <h3 className="font-serif text-xl font-bold text-stone-800">No articles matched your filter</h3>
            <p className="text-xs text-stone-500 max-w-sm mx-auto">
              Try adjusting your search keywords or resetting your category selections.
            </p>
            <button
              onClick={() => {
                setSelectedCategory('All Posts');
                setSearchQuery('');
                setSelectedTag(null);
              }}
              className="px-4 py-2 bg-brave-700 text-white text-xs font-semibold rounded-xl"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPosts.map((post: BlogPost, index: number) => (
              <ScrollReveal key={post.id} direction="up" delay={index * 100}>
                <article
                  className="bg-white rounded-3xl overflow-hidden shadow-md border border-stone-100 hover:shadow-xl hover:border-brave-300 transition-all duration-300 flex flex-col justify-between group hover-lift h-full"
                >
                  <div>
                    <div className="relative aspect-[16/10] overflow-hidden bg-stone-100">
                      <img
                        src={post.coverImage}
                        alt={post.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-md px-2.5 py-1 rounded-full text-[11px] font-bold text-brave-800 shadow-sm flex items-center gap-1">
                        <span>{post.category}</span>
                      </div>
                    </div>

                    <div className="p-6 space-y-3">
                      <div className="flex items-center justify-between text-[11px] text-stone-500 font-medium">
                        <span>{post.publishedAt}</span>
                        <span>{post.readTime}</span>
                      </div>

                      <h2 className="font-serif text-lg font-bold text-stone-900 group-hover:text-brave-700 transition-colors line-clamp-2 leading-snug">
                        <Link to={`/blog/${post.slug}`}>{post.title}</Link>
                      </h2>

                      <p className="text-xs text-stone-600 line-clamp-3 leading-relaxed">
                        {post.excerpt}
                      </p>
                    </div>
                  </div>

                  <div className="p-6 pt-0 space-y-3">
                    <div className="flex items-center justify-between text-[11px] text-stone-500 pt-3 border-t border-stone-100">
                      <div className="flex items-center gap-1.5 font-semibold text-stone-700">
                        <img
                          src={post.author.avatar}
                          alt={post.author.name}
                          className="w-5 h-5 rounded-full object-cover"
                        />
                        <span>{post.author.name}</span>
                      </div>

                      <div className="flex items-center gap-3">
                        <span className="flex items-center gap-1">
                          <Eye className="w-3.5 h-3.5 text-stone-400" /> {post.views}
                        </span>
                        <span className="flex items-center gap-1">
                          <MessageSquare className="w-3.5 h-3.5 text-stone-400" /> {post.commentsCount}
                        </span>
                      </div>
                    </div>

                    <Link
                      to={`/blog/${post.slug}`}
                      className="w-full py-2.5 rounded-xl bg-brave-50 hover:bg-brave-700 text-brave-800 hover:text-white font-bold text-xs flex items-center justify-center gap-1.5 transition-colors border border-brave-200/50"
                    >
                      <span>Read Full Article</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
