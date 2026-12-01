import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import { BlogPost, Product, ServiceItem } from '../types';
import { LiveButterfly } from '../components/common/LiveButterfly';
import { ScrollReveal } from '../components/common/ScrollReveal';
import { AmbientFloatingButterflies } from '../components/common/AmbientFloatingButterflies';
import {
  Sparkles,
  Heart,
  Package,
  BookOpen,
  ArrowRight,
  ShieldCheck,
  Calendar,
  Users,
  CheckCircle2,
  Quote,
  RefreshCw,
  ShoppingBag,
  Send,
  Star
} from 'lucide-react';
import { INITIAL_SERVICES } from '../data/services';

const INSPIRATIONAL_QUOTES = [
  {
    quote: "Living with a body that doesn’t always cooperate, but a God who always does.",
    scripture: "2 Corinthians 12:9"
  },
  {
    quote: "Born to fly: The cocoon felt like the end, but it was really just your divine beginning.",
    scripture: "Isaiah 40:31"
  },
  {
    quote: "When is failure really failure? Only when you decide to stop letting God use your story.",
    scripture: "Romans 8:28"
  },
  {
    quote: "Lord enlarge my territory—not just for success, but so I can expand the reach of Your love and comfort.",
    scripture: "1 Chronicles 4:10"
  },
  {
    quote: "When quiet strength roars: You don’t have to shout to be powerful in God's kingdom.",
    scripture: "Isaiah 30:15"
  }
];

export const HomePage: React.FC<{
  onOpenAssistant?: () => void;
  onOpenDonate?: () => void;
  onOpenBraveBox?: () => void;
}> = ({ onOpenAssistant, onOpenDonate, onOpenBraveBox }) => {
  const { blogPosts, products, subscribeEmail, showToast } = useStore();
  const [quoteIndex, setQuoteIndex] = useState(0);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterName, setNewsletterName] = useState('');

  const currentQuote = INSPIRATIONAL_QUOTES[quoteIndex];

  const handleNextQuote = () => {
    setQuoteIndex((quoteIndex + 1) % INSPIRATIONAL_QUOTES.length);
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    subscribeEmail(newsletterEmail.trim(), newsletterName.trim() || undefined);
    setNewsletterEmail('');
    setNewsletterName('');
    showToast('Welcome to the Brave Bold Living community! 💛', 'success');
  };

  const featuredPosts = blogPosts.slice(0, 3);
  const featuredProducts = products.slice(0, 3);
  const featuredServices = INITIAL_SERVICES.slice(0, 2);

  return (
    <div className="space-y-24 pb-20 overflow-hidden">
      {/* 1. Hero Section with Live Flying Butterfly and Ambient Glow */}
      <section className="relative overflow-hidden pt-10 pb-20 lg:pt-16 lg:pb-28 hero-gradient border-b border-brave-100">
        {/* Ambient Floating Butterflies in background */}
        <AmbientFloatingButterflies count={3} />

        {/* Decorative ambient glowing orbs */}
        <div className="absolute top-10 right-10 w-96 h-96 bg-brave-300/25 rounded-full blur-3xl pointer-events-none animate-pulse" style={{ animationDuration: '6s' }}></div>
        <div className="absolute bottom-5 left-10 w-80 h-80 bg-sunshine-300/20 rounded-full blur-3xl pointer-events-none animate-pulse" style={{ animationDuration: '8s' }}></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Content */}
            <div className="md:col-span-7 space-y-6 text-center md:text-left">
              <ScrollReveal direction="up" delay={50}>
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/90 border border-brave-200 text-brave-900 text-xs font-bold uppercase tracking-wider shadow-sm hover:shadow-glow-teal transition-all">
                  <Sparkles className="w-3.5 h-3.5 text-sunshine-500 animate-pulse" />
                  <span>Faith • Resilience • Grace • Community</span>
                </div>
              </ScrollReveal>

              <ScrollReveal direction="up" delay={150}>
                <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-brave-950 leading-[1.12]">
                  Where Faith Meets{' '}
                  <span className="italic text-brave-700 font-serif underline decoration-sunshine-400 decoration-wavy decoration-2">
                    Fearlessness
                  </span>.
                </h1>
              </ScrollReveal>

              <ScrollReveal direction="up" delay={250}>
                <p className="text-sm sm:text-base lg:text-lg text-stone-700 max-w-2xl mx-auto md:mx-0 leading-relaxed font-sans">
                  Welcome to <strong>Brave Bold Living</strong>—a faith-filled sanctuary for those navigating chronic illness, autoimmune diagnoses, motherhood, and purposeful living. Founded by Crohn’s warrior and ministry leader <strong>Chrislene Terilus</strong>.
                </p>
              </ScrollReveal>

              <ScrollReveal direction="up" delay={350}>
                <div className="flex flex-wrap items-center justify-center md:justify-start gap-3.5 pt-2">
                  <Link
                    to="/foundation"
                    className="px-5 sm:px-6 py-3.5 rounded-2xl bg-gradient-to-r from-brave-700 to-brave-800 hover:from-brave-800 hover:to-brave-900 text-white font-bold text-xs sm:text-sm shadow-xl shadow-brave-700/20 flex items-center gap-2 transition-all hover:scale-[1.03] active:scale-[0.98] group"
                  >
                    <Heart className="w-4 h-4 text-sunshine-300 fill-sunshine-300 group-hover:scale-110 transition-transform" />
                    <span>Brave Bold Foundation</span>
                  </Link>

                  <button
                    onClick={onOpenBraveBox}
                    className="px-5 sm:px-6 py-3.5 rounded-2xl bg-gradient-to-r from-sunshine-400 to-sunshine-500 hover:from-sunshine-300 hover:to-sunshine-400 text-stone-950 font-bold text-xs sm:text-sm shadow-lg shadow-sunshine-500/25 flex items-center gap-2 transition-all hover:scale-[1.03] active:scale-[0.98]"
                  >
                    <Package className="w-4 h-4" />
                    <span>Request a Brave Box™</span>
                  </button>

                  <Link
                    to="/blog"
                    className="px-4 sm:px-5 py-3.5 rounded-2xl bg-white hover:bg-stone-50 text-stone-800 font-semibold text-xs sm:text-sm border border-stone-200 shadow-sm transition-all hover:border-brave-300"
                  >
                    Read The Blog &rarr;
                  </Link>
                </div>
              </ScrollReveal>

              {/* Verified Trust stats */}
              <ScrollReveal direction="up" delay={450}>
                <div className="pt-8 border-t border-brave-200/70 grid grid-cols-3 gap-4 max-w-lg mx-auto md:mx-0 text-center md:text-left">
                  <div>
                    <div className="font-serif text-2xl font-bold text-brave-900">7+</div>
                    <div className="text-xs text-stone-600 font-medium">Published Devotionals</div>
                  </div>
                  <div>
                    <div className="font-serif text-2xl font-bold text-brave-900">Faith</div>
                    <div className="text-xs text-stone-600 font-medium">Community Mission</div>
                  </div>
                  <div>
                    <div className="font-serif text-2xl font-bold text-brave-900">Hope</div>
                    <div className="text-xs text-stone-600 font-medium">Care & Encouragement</div>
                  </div>
                </div>
              </ScrollReveal>
            </div>

            {/* Right Hero Image Card with Interactive Live Flying Butterfly */}
            <div className="md:col-span-5 relative">
              <ScrollReveal direction="zoom" delay={200}>
                <div className="relative mx-auto max-w-md md:max-w-none">
                  {/* Decorative Frame Glow */}
                  <div className="absolute -inset-2 rounded-3xl bg-gradient-to-tr from-brave-600 via-sunshine-400 to-brave-400 opacity-40 blur-xl"></div>

                  <div className="relative bg-white rounded-3xl p-4 sm:p-5 shadow-2xl border border-brave-100 group">
                    <div className="aspect-[4/5] rounded-2xl overflow-hidden bg-stone-100 relative">
                      <img
                        src="/chrislene-portrait.jpg"
                        alt="Chrislene Terilus - Founder"
                        className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-brave-950/90 via-brave-950/30 to-transparent"></div>

                      {/* 🦋 LIVE 3D BUTTERFLY HOVERING IN PLACE */}
                      <div className="absolute top-4 right-4 z-20 flex flex-col items-center">
                        <div className="w-16 h-16 rounded-2xl bg-white/85 backdrop-blur-md p-1 shadow-lg flex items-center justify-center border border-white/60 hover:scale-110 transition-transform">
                          <LiveButterfly size="md" variant="teal" flying={true} interactive={true} showTrail={true} />
                        </div>
                        <span className="text-[9px] font-bold text-sunshine-300 bg-brave-950/80 px-2 py-0.5 rounded-full mt-1 border border-sunshine-400/30 shadow">
                          Born to Fly 🦋
                        </span>
                      </div>

                      <div className="absolute bottom-4 left-4 right-4 text-white space-y-1">
                        <span className="text-[11px] uppercase tracking-wider font-bold text-sunshine-400">
                          Founder & Crohn's Warrior
                        </span>
                        <h3 className="font-serif text-xl font-bold text-white">
                          Chrislene Terilus
                        </h3>
                        <p className="text-xs text-stone-200 line-clamp-2">
                          “Even when my body feels weak, my spirit will always declare God's faithfulness.”
                        </p>
                      </div>
                    </div>

                    {/* Floating Autoimmune Advocate badge */}
                    <div className="absolute -bottom-4 -left-4 bg-white rounded-2xl p-3.5 shadow-xl border border-brave-100 flex items-center gap-3 animate-bounce" style={{ animationDuration: '4s' }}>
                      <div className="w-10 h-10 rounded-xl bg-brave-50 text-brave-800 flex items-center justify-center font-bold">
                        <ShieldCheck className="w-5 h-5 text-brave-700" />
                      </div>
                      <div className="text-left">
                        <div className="text-xs font-bold text-stone-900">Autoimmune Advocate</div>
                        <div className="text-[11px] text-stone-500">Crohn's • HS • IBS Support</div>
                      </div>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Interactive Inspiration Quote Bar */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6">
        <ScrollReveal direction="up" delay={100}>
          <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-soft-card border border-brave-100 flex flex-col sm:flex-row items-center justify-between gap-6 relative overflow-hidden hover-lift">
            <div className="w-12 h-12 rounded-2xl bg-brave-50 text-brave-700 flex items-center justify-center shrink-0">
              <Quote className="w-6 h-6" />
            </div>

            <div className="flex-1 text-center sm:text-left space-y-1">
              <p className="font-serif italic text-base sm:text-lg text-stone-800 leading-snug">
                “{currentQuote.quote}”
              </p>
              <div className="text-xs font-bold text-brave-700 tracking-wider uppercase">
                {currentQuote.scripture}
              </div>
            </div>

            <button
              onClick={handleNextQuote}
              className="p-3 rounded-2xl bg-brave-50 hover:bg-brave-100 text-brave-900 text-xs font-bold flex items-center gap-1.5 transition-all hover:scale-105 active:scale-95 shrink-0"
              title="Next Inspirational Scripture"
            >
              <RefreshCw className="w-3.5 h-3.5 text-sunshine-600" />
              <span>Inspire Me</span>
            </button>
          </div>
        </ScrollReveal>
      </section>

      {/* 3. Non-Profit Foundation Spotlight in Butterfly Petrol & Gold */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal direction="up" delay={150}>
          <div className="foundation-gradient text-white rounded-3xl p-8 sm:p-12 lg:p-16 shadow-2xl relative overflow-hidden border border-brave-700/50">
            {/* Ambient gold butterfly in corner */}
            <div className="absolute top-6 right-8 opacity-40 hover:opacity-100 transition-opacity">
              <LiveButterfly size="sm" variant="gold" flying={true} />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-10 items-center relative z-10">
              <div className="md:col-span-7 space-y-5">
                <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-brave-500/20 text-brave-300 text-xs font-bold uppercase tracking-wider border border-brave-400/30">
                  <ShieldCheck className="w-4 h-4 text-sunshine-400" />
                  <span>Our Community-Impact Initiative</span>
                </div>

                <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-tight">
                  The Brave Bold Foundation
                </h2>

                <p className="text-stone-200 text-sm sm:text-base leading-relaxed">
                  A dedicated community mission raising awareness and providing tangible assistance for individuals and families impacted by autoimmune diseases including <strong>Crohn's Disease</strong>, <strong>Hidradenitis Suppurativa (HS)</strong>, <strong>Irritable Bowel Syndrome (IBS)</strong>, and <strong>Lupus</strong>.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  <div className="flex items-center gap-2 text-xs text-stone-200">
                    <CheckCircle2 className="w-4 h-4 text-sunshine-400 shrink-0" />
                    <span>Brave Boxes™ Care Package Initiative</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-stone-200">
                    <CheckCircle2 className="w-4 h-4 text-sunshine-400 shrink-0" />
                    <span>Copay Assistance Resource Guides</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-stone-200">
                    <CheckCircle2 className="w-4 h-4 text-sunshine-400 shrink-0" />
                    <span>Faith Over Flare™ Support Initiative</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-stone-200">
                    <CheckCircle2 className="w-4 h-4 text-sunshine-400 shrink-0" />
                    <span>Patient Resource Navigation</span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-4 pt-4">
                  <Link
                    to="/foundation"
                    className="px-6 py-3.5 rounded-2xl bg-gradient-to-r from-sunshine-400 to-sunshine-500 hover:from-sunshine-300 hover:to-sunshine-400 text-stone-950 font-bold text-xs uppercase tracking-wider shadow-lg shadow-sunshine-500/25 transition-all hover:scale-[1.03]"
                  >
                    Explore Foundation Hub
                  </Link>
                  <button
                    onClick={onOpenDonate}
                    className="px-6 py-3.5 rounded-2xl bg-brave-700 hover:bg-brave-600 text-white font-bold text-xs uppercase tracking-wider border border-brave-500/40 shadow-lg transition-all hover:scale-[1.03]"
                  >
                    Donate & Sponsor a Box
                  </button>
                </div>
              </div>

              <div className="md:col-span-5 bg-white/10 backdrop-blur-md rounded-3xl p-6 border border-white/15 space-y-4 text-center hover-lift">
                <Package className="w-12 h-12 text-sunshine-400 mx-auto animate-bounce" style={{ animationDuration: '3s' }} />
                <h3 className="font-serif text-xl font-bold text-white">Know Someone in the Hospital or Flaring?</h3>
                <p className="text-xs text-stone-300 leading-relaxed">
                  Nominate a loved one or request a free Brave Box™ filled with comforting blankets, gentle teas, soothing balms, and prayer devotionals.
                </p>
                <button
                  onClick={onOpenBraveBox}
                  className="w-full py-3 bg-white text-brave-950 hover:bg-sunshine-100 font-bold text-xs uppercase tracking-wider rounded-xl shadow transition-all hover:scale-102"
                >
                  Send a Brave Box™
                </button>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* 4. Latest Blog Articles & Real Post Imports */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <ScrollReveal direction="up" delay={50}>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-stone-200 pb-5">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-brave-700">
                Fresh Reflections & Encouragement
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-stone-900 mt-1">
                From The Brave Bold Living Blog
              </h2>
            </div>
            <Link
              to="/blog"
              className="text-xs font-bold text-brave-700 hover:text-brave-900 flex items-center gap-1 group"
            >
              <span>Browse All {blogPosts.length} Articles</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featuredPosts.map((post: BlogPost, index: number) => (
            <ScrollReveal key={post.id} direction="up" delay={index * 120}>
              <article
                className="bg-white rounded-3xl overflow-hidden shadow-sm border border-stone-200 hover:shadow-xl hover:border-brave-300 transition-all duration-300 flex flex-col justify-between group hover-lift h-full"
              >
                <div>
                  <div className="relative aspect-[16/10] overflow-hidden bg-stone-100">
                    <img
                      src={post.coverImage}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm text-[11px] font-bold text-brave-800 px-3 py-1 rounded-full shadow">
                      {post.category}
                    </span>
                  </div>

                  <div className="p-6 space-y-3">
                    <div className="text-[11px] text-stone-500 font-medium">
                      {post.publishedAt} • {post.readTime}
                    </div>

                    <h3 className="font-serif text-lg font-bold text-stone-900 group-hover:text-brave-700 transition-colors line-clamp-2 leading-snug">
                      <Link to={`/blog/${post.slug}`}>{post.title}</Link>
                    </h3>

                    <p className="text-xs text-stone-600 line-clamp-3 leading-relaxed">
                      {post.excerpt}
                    </p>
                  </div>
                </div>

                <div className="p-6 pt-0">
                  <Link
                    to={`/blog/${post.slug}`}
                    className="w-full py-2.5 rounded-xl bg-brave-50 hover:bg-brave-700 text-brave-800 hover:text-white font-bold text-xs flex items-center justify-center gap-1.5 transition-colors border border-brave-200/60"
                  >
                    <span>Read Post</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* 5. Merchandise & Shop Showcase */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <ScrollReveal direction="up" delay={50}>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-stone-200 pb-5">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-brave-700">
                Wear Your Courage
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-stone-900 mt-1">
                Brave Bold Living Essentials
              </h2>
            </div>
            <Link
              to="/shop"
              className="text-xs font-bold text-brave-700 hover:text-brave-900 flex items-center gap-1 group"
            >
              <span>View All Shop Items</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredProducts.map((product: Product, index: number) => (
            <ScrollReveal key={product.id} direction="up" delay={index * 120}>
              <div
                className="bg-white rounded-3xl overflow-hidden shadow-sm border border-stone-200 hover:shadow-xl hover:border-brave-300 transition-all duration-300 flex flex-col justify-between group p-4 hover-lift h-full"
              >
                <div className="space-y-3">
                  <div className="aspect-square rounded-2xl overflow-hidden bg-stone-50 relative">
                    <img
                      src={product.images[0]}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    {product.badge && (
                      <span className="absolute top-3 left-3 bg-brave-900 text-white text-[10px] font-bold px-2.5 py-0.5 rounded-full shadow">
                        {product.badge}
                      </span>
                    )}
                  </div>

                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-brave-700">
                        {product.category}
                      </span>
                      <div className="flex items-center gap-1 text-[11px] text-sunshine-500 font-bold">
                        <Star className="w-3 h-3 fill-sunshine-400" />
                        <span>{product.rating}</span>
                      </div>
                    </div>
                    <h3 className="font-serif text-base font-bold text-stone-900 line-clamp-1 mt-0.5">
                      {product.name}
                    </h3>
                    <p className="text-xs text-stone-600 line-clamp-2 mt-1">
                      {product.description}
                    </p>
                  </div>
                </div>

                <div className="pt-4 border-t border-stone-100 flex items-center justify-between mt-3">
                  <span className="font-bold text-base text-stone-900">
                    ${product.price.toFixed(2)}
                  </span>
                  <Link
                    to="/shop"
                    className="px-4 py-2 rounded-xl bg-brave-700 hover:bg-brave-800 text-white text-xs font-bold flex items-center gap-1.5 shadow transition-colors hover:scale-105"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" />
                    <span>Shop Item</span>
                  </Link>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* 6. Professional Services Section */}
      <section className="bg-brave-50/50 py-16 border-y border-brave-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <ScrollReveal direction="up" delay={50}>
            <div className="text-center max-w-2xl mx-auto space-y-2">
              <span className="text-xs font-bold uppercase tracking-wider text-brave-700">
                Concierge, Events & Life Skills
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-stone-900">
                Ventures & Professional Services
              </h2>
              <p className="text-xs sm:text-sm text-stone-600">
                Beyond the foundation, explore Chrislene's tailored offerings across luxury event design, certified safety training, and family concierge.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {featuredServices.map((srv: ServiceItem, index: number) => (
              <ScrollReveal key={srv.id} direction="up" delay={index * 150}>
                <div
                  className="bg-white rounded-3xl overflow-hidden shadow-md border border-stone-200 hover:shadow-xl hover:border-brave-300 transition-all duration-300 flex flex-col justify-between hover-lift h-full"
                >
                  <div className="aspect-[16/9] overflow-hidden bg-stone-100">
                    <img
                      src={srv.image}
                      alt={srv.title}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    />
                  </div>

                  <div className="p-6 sm:p-8 space-y-3 flex-1 flex flex-col justify-between">
                    <div>
                      <span className="px-3 py-1 rounded-full bg-brave-50 text-brave-800 font-bold text-xs border border-brave-200">
                        {srv.category}
                      </span>
                      <h3 className="font-serif text-2xl font-bold text-stone-900 mt-2">
                        {srv.title}
                      </h3>
                      <p className="text-xs text-stone-600 leading-relaxed mt-1">
                        {srv.description}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-stone-100 flex items-center justify-between">
                      <span className="text-xs font-bold text-stone-800">{srv.priceText}</span>
                      <Link
                        to="/services"
                        className="text-xs font-bold text-brave-700 hover:text-brave-900 flex items-center gap-1"
                      >
                        <span>Learn & Book</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Newsletter & Spiritual Encouragement */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6">
        <ScrollReveal direction="zoom" delay={100}>
          <div className="foundation-gradient text-white rounded-3xl p-8 sm:p-12 shadow-2xl border border-brave-700/50 text-center space-y-6 relative overflow-hidden">
            {/* Live Gold Butterfly fluttering in the newsletter header */}
            <div className="mx-auto w-16 h-16 flex items-center justify-center">
              <LiveButterfly size="md" variant="gold" flying={true} />
            </div>

            <div className="max-w-xl mx-auto space-y-2">
              <span className="text-xs font-bold uppercase tracking-wider text-sunshine-400">
                Weekly Nourishment For Your Spirit
              </span>
              <h3 className="font-serif text-3xl sm:text-4xl font-bold text-white">
                Join The Brave Bold Living Circle
              </h3>
              <p className="text-xs sm:text-sm text-stone-300 leading-relaxed">
                Receive Chrislene’s monthly devotional reflections, autoimmune management tips, and notifications for support circles directly to your inbox.
              </p>
            </div>

            <form onSubmit={handleNewsletterSubmit} className="max-w-md mx-auto space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <input
                  type="text"
                  placeholder="First Name"
                  value={newsletterName}
                  onChange={e => setNewsletterName(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-stone-950/60 text-white text-xs border border-brave-700/60 focus:outline-none focus:ring-2 focus:ring-sunshine-400"
                />
                <input
                  type="email"
                  required
                  placeholder="Your Email Address *"
                  value={newsletterEmail}
                  onChange={e => setNewsletterEmail(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-stone-950/60 text-white text-xs border border-brave-700/60 focus:outline-none focus:ring-2 focus:ring-sunshine-400"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 bg-gradient-to-r from-sunshine-400 to-sunshine-500 hover:from-sunshine-300 hover:to-sunshine-400 text-stone-950 font-bold text-xs uppercase tracking-wider rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 hover:scale-102 active:scale-98"
              >
                <Send className="w-4 h-4" />
                <span>Subscribe For Free Encouragement</span>
              </button>
              <div className="text-[11px] text-stone-400">
                Zero spam. Unsubscribe anytime with one click.
              </div>
            </form>
          </div>
        </ScrollReveal>
      </section>
    </div>
  );
};
