import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { SocialMediaPost } from '../../types';
import { ScrollReveal } from './ScrollReveal';
import {
  Instagram,
  Youtube,
  Facebook,
  Video,
  Heart,
  MessageCircle,
  ExternalLink,
  Sparkles
} from 'lucide-react';

export const SocialMediaStreamWall: React.FC = () => {
  const { socialPosts } = useStore();
  const [activePlatform, setActivePlatform] = useState<string>('all');

  const filteredPosts = socialPosts.filter(p =>
    activePlatform === 'all' || p.platform === activePlatform
  );

  const getPlatformMeta = (platform: SocialMediaPost['platform']) => {
    switch (platform) {
      case 'instagram':
        return { name: 'Instagram', icon: Instagram, color: 'text-pink-600 bg-pink-50 border-pink-200' };
      case 'youtube':
        return { name: 'YouTube', icon: Youtube, color: 'text-red-600 bg-red-50 border-red-200' };
      case 'facebook':
        return { name: 'Facebook', icon: Facebook, color: 'text-blue-600 bg-blue-50 border-blue-200' };
      case 'tiktok':
        return { name: 'TikTok', icon: Video, color: 'text-stone-900 bg-stone-100 border-stone-300' };
    }
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brave-100 text-brave-900 text-xs font-bold uppercase tracking-wider border border-brave-300/60 shadow-sm mb-2">
            <Sparkles className="w-3.5 h-3.5 text-sunshine-500" />
            <span>Community Social Stream</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-stone-900 tracking-tight">
            Follow the Journey & Daily Inspiration
          </h2>
          <p className="text-xs sm:text-sm text-stone-600 mt-1">
            Real-time devotionals, behind-the-scenes Brave Box™ packing, and autoimmune wisdom from @braveboldliving.
          </p>
        </div>

        {/* Platform Filter Buttons */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
          {[
            { id: 'all', label: 'All Feeds' },
            { id: 'instagram', label: 'Instagram' },
            { id: 'youtube', label: 'YouTube' },
            { id: 'tiktok', label: 'TikTok' },
            { id: 'facebook', label: 'Facebook' }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActivePlatform(tab.id)}
              className={
                'px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ' +
                (activePlatform === tab.id
                  ? 'bg-stone-900 text-white shadow-sm'
                  : 'bg-stone-100 hover:bg-stone-200 text-stone-700')
              }
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Grid of Social Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {filteredPosts.map((post, idx) => {
          const meta = getPlatformMeta(post.platform);
          const PlatformIcon = meta.icon;

          return (
            <ScrollReveal key={post.id} direction="up" delay={idx * 80}>
              <div className="bg-white rounded-3xl overflow-hidden border border-stone-200 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col group hover:-translate-y-1">
                {/* Media Header */}
                <div className="aspect-[4/3] bg-stone-100 relative overflow-hidden">
                  <img
                    src={post.mediaUrl}
                    alt={post.title || post.authorHandle}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-950/60 via-transparent to-transparent"></div>

                  {/* Platform Badge */}
                  <div className="absolute top-3 left-3">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl text-[11px] font-bold border backdrop-blur-md shadow-sm bg-white/90 text-stone-900">
                      <PlatformIcon className="w-3.5 h-3.5 text-brave-700" />
                      <span>{meta.name}</span>
                    </span>
                  </div>

                  {/* Post Type Indicator */}
                  {post.mediaType === 'video' || post.mediaType === 'reel' ? (
                    <div className="absolute top-3 right-3 w-7 h-7 rounded-full bg-stone-950/70 text-white flex items-center justify-center backdrop-blur-sm">
                      <Video className="w-3.5 h-3.5" />
                    </div>
                  ) : null}

                  {/* Handle footer overlay */}
                  <div className="absolute bottom-2.5 left-3 right-3 text-white text-xs font-bold truncate">
                    {post.authorHandle}
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-4 space-y-3 flex-1 flex flex-col justify-between">
                  <div>
                    {post.title && (
                      <h4 className="font-serif font-bold text-sm text-stone-900 line-clamp-1 mb-1">
                        {post.title}
                      </h4>
                    )}
                    <p className="text-xs text-stone-600 line-clamp-3 leading-relaxed">
                      {post.content}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-stone-100 flex items-center justify-between text-xs text-stone-500">
                    <div className="flex items-center gap-3">
                      {post.likesCount ? (
                        <span className="flex items-center gap-1 text-[11px] font-semibold text-rose-600">
                          <Heart className="w-3.5 h-3.5 fill-rose-500 text-rose-500" />
                          {post.likesCount.toLocaleString()}
                        </span>
                      ) : null}
                      {post.commentsCount ? (
                        <span className="flex items-center gap-1 text-[11px] font-semibold text-stone-600">
                          <MessageCircle className="w-3.5 h-3.5" />
                          {post.commentsCount}
                        </span>
                      ) : null}
                    </div>

                    <a
                      href={post.postUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-brave-700 hover:text-brave-900 font-bold flex items-center gap-1 hover:underline text-xs"
                    >
                      <span>View</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          );
        })}
      </div>
    </section>
  );
};
