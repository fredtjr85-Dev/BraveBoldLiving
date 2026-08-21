import { TrendingProductIdea, AITrendSearchParams, Product } from '../types';
import { INITIAL_TRENDING_PRODUCTS } from '../data/trendingProducts';

export class AITrendEngine {
  static searchTrends(params: AITrendSearchParams, currentTrends: TrendingProductIdea[] = INITIAL_TRENDING_PRODUCTS): TrendingProductIdea[] {
    const { query = '', theme = 'All', minMargin = 0, vendor = 'All' } = params;

    let filtered = [...currentTrends];

    if (theme && theme !== 'All') {
      filtered = filtered.filter(p => p.missionCategory === theme);
    }

    if (minMargin > 0) {
      filtered = filtered.filter(p => p.marginPercent >= minMargin);
    }

    if (vendor && vendor !== 'All') {
      filtered = filtered.filter(p => p.recommendedVendor.toLowerCase().includes(vendor.toLowerCase()));
    }

    if (query.trim()) {
      const q = query.toLowerCase();
      filtered = filtered.filter(p =>
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.whyItFitsMission.toLowerCase().includes(q) ||
        p.suggestedTags.some(t => t.toLowerCase().includes(q))
      );
    }

    return filtered;
  }

  static generateAITrendIdea(prompt: string): TrendingProductIdea {
    const cleanPrompt = prompt.trim();
    const id = 'ai-trend-' + Date.now();

    let missionCategory: TrendingProductIdea['missionCategory'] = 'Warrior Apparel & Comfort';
    if (cleanPrompt.toLowerCase().includes('faith') || cleanPrompt.toLowerCase().includes('prayer') || cleanPrompt.toLowerCase().includes('scripture')) {
      missionCategory = 'Faith & Devotion';
    } else if (cleanPrompt.toLowerCase().includes('flare') || cleanPrompt.toLowerCase().includes('pain') || cleanPrompt.toLowerCase().includes('crohn')) {
      missionCategory = 'Chronic Illness & Flare-up Relief';
    } else if (cleanPrompt.toLowerCase().includes('tea') || cleanPrompt.toLowerCase().includes('gut') || cleanPrompt.toLowerCase().includes('nutrition')) {
      missionCategory = 'Mindful Wellness & Nutrition';
    } else if (cleanPrompt.toLowerCase().includes('gift') || cleanPrompt.toLowerCase().includes('box') || cleanPrompt.toLowerCase().includes('foundation')) {
      missionCategory = 'Foundation Advocacy & Gifting';
    }

    const estimatedRetailPrice = Math.floor(Math.random() * 25) + 24;
    const estimatedSupplierCost = Math.floor(estimatedRetailPrice * 0.32);
    const marginPercent = Math.round(((estimatedRetailPrice - estimatedSupplierCost) / estimatedRetailPrice) * 100);

    return {
      id,
      title: cleanPrompt.replace(/^(create|generate|find|trending|make)s+/i, '').replace(/\b\w/g, l => l.toUpperCase()),
      missionCategory,
      suggestedCategory: missionCategory === 'Chronic Illness & Flare-up Relief' ? 'Wellness & Flare Care' : 'Apparel & Comfort',
      description: 'AI-engineered high-demand merchandise item designed specifically for the Brave Bold Living community.',
      whyItFitsMission: 'Resonates with faith warriors seeking daily courage and tangible health support.',
      demandScore: Math.floor(Math.random() * 10) + 90,
      trendVelocity: 'Exploding',
      estimatedRetailPrice,
      estimatedSupplierCost,
      marginPercent,
      recommendedVendor: 'Printify / Printful',
      suggestedMockupUrl: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=800&q=80',
      features: [
        'Premium High-Quality Materials with Butterfly Emblem',
        'High Margin Direct-to-Consumer Pricing',
        'Available for Instant Print-on-Demand Fulfillment',
        'Cross-Listed to TikTok Shop & Amazon'
      ],
      targetAudience: 'Brave Bold Living community, chronic illness fighters, faith apparel lovers.',
      suggestedTags: ['BraveBoldLiving', 'FaithWarrior', 'TrendingMerch', 'HighMargin'],
      salesChannels: ['TikTok Shop', 'Amazon', 'Shopify', 'Zeffy'],
      marketingHook: 'Transform daily resilience into inspiring style. Limited edition drop.',
      status: 'idea',
      discoveredAt: new Date().toISOString()
    };
  }

  static convertToProduct(trend: TrendingProductIdea): Omit<Product, 'id'> {
    const slug = trend.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    
    return {
      name: trend.title,
      slug,
      price: trend.estimatedRetailPrice,
      originalPrice: Math.round(trend.estimatedRetailPrice * 1.25),
      category: trend.suggestedCategory,
      description: trend.description + ' ' + trend.whyItFitsMission,
      badge: trend.trendVelocity === 'Exploding' ? '🔥 Trending Viral' : 'Warrior Favorite',
      inStock: true,
      images: [trend.suggestedMockupUrl],
      features: trend.features,
      podProvider: trend.recommendedVendor.toLowerCase().includes('printful') ? 'printful' : 'printify',
      channelLinks: {
        tiktokShop: trend.salesChannels.includes('TikTok Shop') ? 'https://shop.tiktok.com/view/product/bbl-live' : undefined,
        amazon: trend.salesChannels.includes('Amazon') ? 'https://www.amazon.com/braveboldliving' : undefined,
        shopify: trend.salesChannels.includes('Shopify') ? 'https://brave-bold-living.myshopify.com' : undefined,
        zeffy: trend.salesChannels.includes('Zeffy') ? 'https://www.zeffy.com/en-US/ticketing/brave-bold-merch' : undefined,
        etsy: trend.salesChannels.includes('Etsy') ? 'https://www.etsy.com/shop/BraveBoldLivingShop' : undefined,
        walmart: trend.salesChannels.includes('Walmart') ? 'https://www.walmart.com/seller/braveboldliving' : undefined,
        ebay: trend.salesChannels.includes('eBay') ? 'https://www.ebay.com/usr/braveboldliving' : undefined,
        temu: trend.salesChannels.includes('Temu') ? 'https://www.temu.com/seller-bbl' : undefined
      }
    };
  }
}
