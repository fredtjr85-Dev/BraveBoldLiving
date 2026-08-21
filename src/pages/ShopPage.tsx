import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { PRODUCT_CATEGORIES } from '../data/products';
import { Product } from '../types';
import { LiveButterfly } from '../components/common/LiveButterfly';
import { ScrollReveal } from '../components/common/ScrollReveal';
import { AmbientFloatingButterflies } from '../components/common/AmbientFloatingButterflies';
import {
  ShoppingBag,
  Star,
  CheckCircle2,
  Plus,
  Minus,
  X,
  Eye,
  Sparkles,
  ExternalLink,
  Package
} from 'lucide-react';
import { SocialMediaStreamWall } from '../components/common/SocialMediaStreamWall';

export const ShopPage: React.FC = () => {
  const { products, addToCart } = useStore();
  const [selectedCategory, setSelectedCategory] = useState('All Products');
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [quickViewQty, setQuickViewQty] = useState(1);

  const filteredProducts = products.filter((p: Product) => {
    if (selectedCategory === 'All Products') return true;
    return p.category === selectedCategory;
  });

  const handleOpenQuickView = (p: Product) => {
    setQuickViewProduct(p);
    setQuickViewQty(1);
  };

  return (
    <div className="space-y-16 pb-24 overflow-hidden">
      {/* 1. Hero Header */}
      <section className="hero-gradient py-16 lg:py-20 border-b border-brave-100 relative">
        <AmbientFloatingButterflies count={2} />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl space-y-4">
            <ScrollReveal direction="up" delay={50}>
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-brave-100 text-brave-900 text-xs font-semibold uppercase tracking-wider border border-brave-300/60 shadow-sm">
                <ShoppingBag className="w-3.5 h-3.5 text-brave-700" />
                <span>Inspirational Merchandise & Tools</span>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="up" delay={150}>
              <h1 className="font-serif text-4xl sm:text-5xl font-bold text-stone-900 tracking-tight">
                Brave Bold Living Collection
              </h1>
            </ScrollReveal>

            <ScrollReveal direction="up" delay={250}>
              <p className="text-sm sm:text-base text-stone-700 leading-relaxed">
                Motivational essentials designed to inspire courage, support your daily wellness routines, and bring hope. <em>A portion of all merchandise proceeds supports the Brave Bold Foundation.</em>
              </p>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 2. Category Filter & Products Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Category Pills */}
        <ScrollReveal direction="up" delay={50}>
          <div className="flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar">
            {PRODUCT_CATEGORIES.map((cat: string) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all hover:scale-103 ${
                  selectedCategory === cat
                    ? 'bg-brave-900 text-white shadow'
                    : 'bg-stone-100 hover:bg-stone-200 text-stone-700'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </ScrollReveal>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((product: Product, index: number) => (
            <ScrollReveal key={product.id} direction="up" delay={index * 100}>
              <div
                className="bg-white rounded-3xl overflow-hidden shadow-sm border border-stone-200 hover:shadow-xl hover:border-brave-300 transition-all duration-300 flex flex-col justify-between group p-5 hover-lift h-full"
              >
                <div className="space-y-4">
                  <div className="relative aspect-square rounded-2xl overflow-hidden bg-stone-50">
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
                    <button
                      onClick={() => handleOpenQuickView(product)}
                      className="absolute bottom-3 right-3 p-2 rounded-xl bg-white/90 backdrop-blur-sm text-stone-800 hover:bg-white shadow opacity-0 group-hover:opacity-100 transition-all hover:scale-110"
                      title="Quick View"
                    >
                      <Eye className="w-4 h-4 text-brave-700" />
                    </button>
                  </div>

                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-brave-700">
                      {product.category}
                    </span>
                    <h3 className="font-serif text-base font-bold text-stone-900 line-clamp-2 mt-0.5 leading-snug group-hover:text-brave-700 transition-colors">
                      {product.name}
                    </h3>
                    <p className="text-xs text-stone-600 line-clamp-2 mt-1 leading-relaxed">
                      {product.description}
                    </p>
                  </div>
                </div>

                <div className="pt-4 border-t border-stone-100 flex items-center justify-between mt-4">
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="text-base font-bold text-stone-900">
                        ${product.price.toFixed(2)}
                      </span>
                      {product.originalPrice && (
                        <span className="text-xs text-stone-700 line-through font-medium">
                          ${product.originalPrice.toFixed(2)}
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-1 text-[11px] text-sunshine-500">
                      <Star className="w-3 h-3 fill-sunshine-400 text-sunshine-400" />
                      <span className="font-semibold text-stone-700">{product.rating}</span>
                    </div>
                  </div>

                  <button
                    onClick={() => addToCart(product)}
                    className="px-4 py-2 rounded-xl bg-brave-700 hover:bg-brave-800 text-white text-xs font-bold flex items-center gap-1.5 shadow transition-all hover:scale-105 active:scale-95"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" />
                    <span>Add to Bag</span>
                  </button>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>

      {/* 3. Community Lifestyle & Social Media Inspiration Stream */}
      <div className="py-8">
        <SocialMediaStreamWall />
      </div>

      {/* 4. Quick View Modal */}
      {quickViewProduct && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-stone-900/70 backdrop-blur-sm"
            onClick={() => setQuickViewProduct(null)}
          />

          <div className="relative bg-white rounded-3xl shadow-2xl max-w-2xl w-full p-6 sm:p-8 overflow-hidden z-10 animate-in zoom-in-95 duration-200">
            <button
              onClick={() => setQuickViewProduct(null)}
              className="absolute top-5 right-5 p-2 rounded-full text-stone-400 hover:text-stone-700 hover:bg-stone-100 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-start">
              <div className="aspect-square rounded-2xl overflow-hidden bg-stone-50 border border-stone-100 relative">
                <img
                  src={quickViewProduct.images[0]}
                  alt={quickViewProduct.name}
                  className="w-full h-full object-cover"
                />
                {quickViewProduct.podProvider && (
                  <span className="absolute bottom-3 left-3 px-2.5 py-1 bg-stone-950/80 text-white rounded-lg text-[10px] font-bold backdrop-blur-sm flex items-center gap-1">
                    <Package className="w-3 h-3 text-purple-400" />
                    <span>Made-to-Order</span>
                  </span>
                )}
              </div>

              <div className="space-y-4">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-brave-700">
                    {quickViewProduct.category}
                  </span>
                  <h3 className="font-serif text-2xl font-bold text-stone-900 mt-1">
                    {quickViewProduct.name}
                  </h3>
                  <div className="flex items-center gap-2 mt-2">
                    <span className="text-xl font-bold text-stone-900">
                      ${quickViewProduct.price.toFixed(2)}
                    </span>
                    {quickViewProduct.originalPrice && (
                      <span className="text-sm text-stone-700 line-through">
                        ${quickViewProduct.originalPrice.toFixed(2)}
                      </span>
                    )}
                  </div>
                </div>

                <p className="text-xs text-stone-600 leading-relaxed">
                  {quickViewProduct.description}
                </p>

                <div className="space-y-1.5 pt-2 border-t border-stone-100">
                  <div className="text-[11px] font-bold text-stone-700 uppercase">Product Features:</div>
                  {quickViewProduct.features.map((feat: string, i: number) => (
                    <div key={i} className="flex items-start gap-1.5 text-xs text-stone-600">
                      <CheckCircle2 className="w-3.5 h-3.5 text-brave-600 mt-0.5 shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>

                {/* Direct Marketplace Buy Links if available */}
                {quickViewProduct.channelLinks && Object.values(quickViewProduct.channelLinks).some(Boolean) && (
                  <div className="pt-2 border-t border-stone-100 space-y-1.5">
                    <div className="text-[10px] font-bold uppercase tracking-wider text-stone-500">
                      Also Available Directly On:
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {quickViewProduct.channelLinks.tiktokShop && (
                        <a href={quickViewProduct.channelLinks.tiktokShop} target="_blank" rel="noopener noreferrer" className="px-2.5 py-1 rounded-lg bg-stone-900 text-white text-[10px] font-bold flex items-center gap-1 hover:bg-stone-800 transition-colors">
                          <span>TikTok Shop</span> <ExternalLink className="w-2.5 h-2.5" />
                        </a>
                      )}
                      {quickViewProduct.channelLinks.amazon && (
                        <a href={quickViewProduct.channelLinks.amazon} target="_blank" rel="noopener noreferrer" className="px-2.5 py-1 rounded-lg bg-amber-600 text-white text-[10px] font-bold flex items-center gap-1 hover:bg-amber-700 transition-colors">
                          <span>Amazon</span> <ExternalLink className="w-2.5 h-2.5" />
                        </a>
                      )}
                      {quickViewProduct.channelLinks.shopify && (
                        <a href={quickViewProduct.channelLinks.shopify} target="_blank" rel="noopener noreferrer" className="px-2.5 py-1 rounded-lg bg-emerald-700 text-white text-[10px] font-bold flex items-center gap-1 hover:bg-emerald-800 transition-colors">
                          <span>Shopify</span> <ExternalLink className="w-2.5 h-2.5" />
                        </a>
                      )}
                      {quickViewProduct.channelLinks.zeffy && (
                        <a href={quickViewProduct.channelLinks.zeffy} target="_blank" rel="noopener noreferrer" className="px-2.5 py-1 rounded-lg bg-teal-600 text-white text-[10px] font-bold flex items-center gap-1 hover:bg-teal-700 transition-colors">
                          <span>Zeffy (0% Fees)</span> <ExternalLink className="w-2.5 h-2.5" />
                        </a>
                      )}
                      {quickViewProduct.channelLinks.etsy && (
                        <a href={quickViewProduct.channelLinks.etsy} target="_blank" rel="noopener noreferrer" className="px-2.5 py-1 rounded-lg bg-orange-600 text-white text-[10px] font-bold flex items-center gap-1 hover:bg-orange-700 transition-colors">
                          <span>Etsy</span> <ExternalLink className="w-2.5 h-2.5" />
                        </a>
                      )}
                      {quickViewProduct.channelLinks.walmart && (
                        <a href={quickViewProduct.channelLinks.walmart} target="_blank" rel="noopener noreferrer" className="px-2.5 py-1 rounded-lg bg-sky-700 text-white text-[10px] font-bold flex items-center gap-1 hover:bg-sky-800 transition-colors">
                          <span>Walmart</span> <ExternalLink className="w-2.5 h-2.5" />
                        </a>
                      )}
                      {quickViewProduct.channelLinks.ebay && (
                        <a href={quickViewProduct.channelLinks.ebay} target="_blank" rel="noopener noreferrer" className="px-2.5 py-1 rounded-lg bg-blue-600 text-white text-[10px] font-bold flex items-center gap-1 hover:bg-blue-700 transition-colors">
                          <span>eBay Charity</span> <ExternalLink className="w-2.5 h-2.5" />
                        </a>
                      )}
                      {quickViewProduct.channelLinks.temu && (
                        <a href={quickViewProduct.channelLinks.temu} target="_blank" rel="noopener noreferrer" className="px-2.5 py-1 rounded-lg bg-amber-700 text-white text-[10px] font-bold flex items-center gap-1 hover:bg-amber-800 transition-colors">
                          <span>Temu</span> <ExternalLink className="w-2.5 h-2.5" />
                        </a>
                      )}
                    </div>
                  </div>
                )}

                <div className="pt-3 border-t border-stone-100 space-y-3">
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-semibold text-stone-700">Quantity:</span>
                    <div className="flex items-center border border-stone-200 rounded-lg overflow-hidden">
                      <button
                        onClick={() => setQuickViewQty(Math.max(1, quickViewQty - 1))}
                        className="p-1 px-2 hover:bg-stone-100"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="text-xs font-bold px-2">{quickViewQty}</span>
                      <button
                        onClick={() => setQuickViewQty(quickViewQty + 1)}
                        className="p-1 px-2 hover:bg-stone-100"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      addToCart(quickViewProduct, quickViewQty);
                      setQuickViewProduct(null);
                    }}
                    className="w-full py-3 rounded-xl bg-brave-700 hover:bg-brave-800 text-white text-xs font-bold flex items-center justify-center gap-2 shadow transition-all hover:scale-102"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    <span>Add to Shopping Bag • ${(quickViewProduct.price * quickViewQty).toFixed(2)}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
