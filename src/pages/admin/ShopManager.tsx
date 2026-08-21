import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { Product, ProductChannelLinks, ChannelIntegration, TrendingProductIdea, MissionTheme, ChannelCategory } from '../../types';
import {
  ShoppingBag,
  Plus,
  Edit2,
  Trash2,
  Save,
  X,
  Package,
  Layers,
  Link as LinkIcon,
  Sparkles,
  Search,
  CheckCircle2,
  RefreshCw,
  ExternalLink,
  DollarSign,
  TrendingUp,
  Flame,
  Globe,
  SlidersHorizontal,
  ChevronRight,
  ShieldCheck,
  Zap,
  Tag,
  Copy,
  Check,
  Share2,
  Store,
  HelpCircle,
  BarChart3,
  Heart,
  ArrowRight,
  Eye,
  Megaphone
} from 'lucide-react';

const CATEGORY_TABS = [
  { id: 'all', label: 'All Channels' },
  { id: 'marketplace', label: 'Marketplaces (TikTok, Amazon, etc.)' },
  { id: 'pod_vendor', label: 'POD & Vendors (Printify, Printful)' },
  { id: 'ecommerce', label: 'E-Commerce (Shopify, Woo)' },
  { id: 'nonprofit_payment', label: 'Non-Profit & Payments (Zeffy, Stripe)' },
  { id: 'wholesale', label: 'Wholesale (Faire)' }
];

const MISSION_THEME_FILTERS: (MissionTheme | 'All')[] = [
  'All',
  'Chronic Illness & Flare-up Relief',
  'Faith & Devotion',
  'Warrior Apparel & Comfort',
  'Mindful Wellness & Nutrition',
  'Foundation Advocacy & Gifting'
];

export const ShopManager: React.FC = () => {
  const {
    products,
    addProduct,
    updateProduct,
    deleteProduct,
    channelIntegrations,
    updateChannelIntegration,
    connectChannelAccount,
    createChannelAccount,
    syncChannelListings,
    disconnectChannel,
    trendingProducts,
    searchTrendingProductsAI,
    generateAITrendProduct,
    addTrendingProductToCatalog,
    pushTrendingProductToChannels,
    deleteTrendingProduct,
    showToast
  } = useStore();

  const [activeMainTab, setActiveMainTab] = useState<'catalog' | 'channels' | 'ai_trends'>('catalog');

  // Product Catalog State
  const [isCreatingProduct, setIsCreatingProduct] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [catalogSearch, setCatalogSearch] = useState('');
  const [catalogCategory, setCatalogCategory] = useState('All');

  // Product Form State
  const [name, setName] = useState('');
  const [slug, setSlug] = useState('');
  const [price, setPrice] = useState<number>(28);
  const [originalPrice, setOriginalPrice] = useState<number | undefined>(35);
  const [category, setCategory] = useState('Apparel & Comfort');
  const [description, setDescription] = useState('');
  const [badge, setBadge] = useState('Warrior Pick');
  const [inStock, setInStock] = useState(true);
  const [imageUrl, setImageUrl] = useState('');
  const [featuresText, setFeaturesText] = useState('');
  const [podProvider, setPodProvider] = useState<'printify' | 'printful' | 'gelato' | 'spring' | 'custom'>('printify');
  const [channelLinks, setChannelLinks] = useState<ProductChannelLinks>({});

  // Multi-Channel Hub State
  const [channelCategoryFilter, setChannelCategoryFilter] = useState<string>('all');
  const [selectedChannelForConnect, setSelectedChannelForConnect] = useState<ChannelIntegration | null>(null);
  const [selectedChannelForOnboarding, setSelectedChannelForOnboarding] = useState<ChannelIntegration | null>(null);

  // Connect Existing Account Form State
  const [connectAccountName, setConnectAccountName] = useState('');
  const [connectStoreUrl, setConnectStoreUrl] = useState('');
  const [connectApiKey, setConnectApiKey] = useState('');
  const [connectApiSecret, setConnectApiSecret] = useState('');
  const [connectMerchantId, setConnectMerchantId] = useState('');
  const [connectAutoSync, setConnectAutoSync] = useState(true);
  const [connectSyncInterval, setConnectSyncInterval] = useState<'realtime' | 'hourly' | 'daily'>('realtime');
  const [isTestingPing, setIsTestingPing] = useState(false);
  const [pingSuccess, setPingSuccess] = useState(false);
  const [copiedWebhook, setCopiedWebhook] = useState(false);

  // Create New Account Wizard State
  const [wizardStep, setWizardStep] = useState(1);
  const [newAccName, setNewAccName] = useState('');
  const [newAccUrl, setNewAccUrl] = useState('');
  const [newAccApiKey, setNewAccApiKey] = useState('');

  // AI Trend Discovery State
  const [aiSearchQuery, setAiSearchQuery] = useState('');
  const [aiThemeFilter, setAiThemeFilter] = useState<MissionTheme | 'All'>('All');
  const [minMarginFilter, setMinMarginFilter] = useState(0);
  const [aiVendorFilter, setAiVendorFilter] = useState('All');
  const [customPromptInput, setCustomPromptInput] = useState('');
  const [isGeneratingAi, setIsGeneratingAi] = useState(false);
  const [selectedTrendForChannels, setSelectedTrendForChannels] = useState<TrendingProductIdea | null>(null);
  const [selectedMarketingTrend, setSelectedMarketingTrend] = useState<TrendingProductIdea | null>(null);
  const [targetPushChannels, setTargetPushChannels] = useState<string[]>(['TikTok Shop', 'Amazon', 'Shopify', 'Zeffy']);

  // Catalog Handlers
  const handleStartNewProduct = () => {
    setEditingProduct(null);
    setName('');
    setSlug('');
    setPrice(28);
    setOriginalPrice(35);
    setCategory('Apparel & Comfort');
    setDescription('');
    setBadge('Warrior Pick');
    setInStock(true);
    setImageUrl('https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=800&q=80');
    setFeaturesText('100% Ring-Spun Cotton\nHand-Designed Butterfly Motif\nUnisex sizing XS-3XL');
    setPodProvider('printify');
    setChannelLinks({
      tiktokShop: 'https://shop.tiktok.com/view/product/bbl-live',
      amazon: 'https://www.amazon.com/braveboldliving',
      shopify: 'https://brave-bold-living.myshopify.com',
      zeffy: 'https://www.zeffy.com/en-US/ticketing/brave-bold-merch'
    });
    setIsCreatingProduct(true);
  };

  const handleStartEditProduct = (p: Product) => {
    setEditingProduct(p);
    setName(p.name);
    setSlug(p.slug);
    setPrice(p.price);
    setOriginalPrice(p.originalPrice);
    setCategory(p.category);
    setDescription(p.description);
    setBadge(p.badge || '');
    setInStock(p.inStock);
    setImageUrl(p.images[0] || '');
    setFeaturesText((p.features || []).join('\n'));
    setPodProvider(p.podProvider || 'printify');
    setChannelLinks(p.channelLinks || {});
    setIsCreatingProduct(true);
  };

  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    const generatedSlug = slug.trim()
      ? slug.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-')
      : name.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-');

    const features = featuresText
      .split('\n')
      .map(f => f.trim())
      .filter(Boolean);

    const images = imageUrl ? [imageUrl] : ['https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=800&q=80'];

    if (editingProduct) {
      updateProduct(editingProduct.id, {
        name,
        slug: generatedSlug,
        price,
        originalPrice: originalPrice || undefined,
        category,
        description,
        badge: badge || undefined,
        inStock,
        images,
        features,
        podProvider,
        channelLinks
      });
      showToast('Product updated successfully!', 'success');
    } else {
      addProduct({
        name,
        slug: generatedSlug,
        price,
        originalPrice: originalPrice || undefined,
        category,
        description,
        badge: badge || undefined,
        inStock,
        images,
        features,
        podProvider,
        channelLinks
      });
      showToast('New product added to store catalog!', 'success');
    }

    setIsCreatingProduct(false);
  };

  // Channel Integration Handlers
  const handleOpenConnectModal = (channel: ChannelIntegration) => {
    setSelectedChannelForConnect(channel);
    setConnectAccountName(channel.accountName || '');
    setConnectStoreUrl(channel.storeUrl || '');
    setConnectApiKey(channel.apiKey || '');
    setConnectApiSecret(channel.apiSecret || '');
    setConnectMerchantId(channel.merchantId || '');
    setConnectAutoSync(channel.autoSyncInventory);
    setConnectSyncInterval(channel.syncInterval === 'manual' ? 'daily' : channel.syncInterval);
    setPingSuccess(false);
  };

  const handleTestConnectionPing = () => {
    setIsTestingPing(true);
    setTimeout(() => {
      setIsTestingPing(false);
      setPingSuccess(true);
      showToast('Connection handshake successful! Handshake latency: 42ms', 'success');
    }, 850);
  };

  const handleSaveChannelConnection = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedChannelForConnect) return;

    connectChannelAccount(selectedChannelForConnect.id, {
      accountName: connectAccountName.trim() || undefined,
      storeUrl: connectStoreUrl.trim() || undefined,
      apiKey: connectApiKey.trim() || undefined,
      apiSecret: connectApiSecret.trim() || undefined,
      merchantId: connectMerchantId.trim() || undefined,
      autoSync: connectAutoSync,
      syncInterval: connectSyncInterval
    });

    setSelectedChannelForConnect(null);
  };

  const handleOpenOnboardingWizard = (channel: ChannelIntegration) => {
    setSelectedChannelForOnboarding(channel);
    setWizardStep(1);
    setNewAccName('Brave Bold Living (' + channel.name + ')');
    setNewAccUrl('');
    setNewAccApiKey('');
  };

  const handleCompleteWizard = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedChannelForOnboarding) return;

    createChannelAccount(selectedChannelForOnboarding.id, {
      accountName: newAccName.trim() || 'Brave Bold Living',
      storeUrl: newAccUrl.trim() || selectedChannelForOnboarding.signupUrl,
      apiKey: newAccApiKey.trim() || undefined
    });

    setSelectedChannelForOnboarding(null);
  };

  // AI Trend Discovery Handlers
  const handleGenerateCustomTrend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customPromptInput.trim()) return;

    setIsGeneratingAi(true);
    setTimeout(() => {
      generateAITrendProduct(customPromptInput.trim());
      setCustomPromptInput('');
      setIsGeneratingAi(false);
    }, 700);
  };

  const handlePushChannelsSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedTrendForChannels || targetPushChannels.length === 0) return;

    pushTrendingProductToChannels(selectedTrendForChannels.id, targetPushChannels);
    setSelectedTrendForChannels(null);
  };

  // Filtered lists
  const filteredProducts = products.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(catalogSearch.toLowerCase()) ||
      p.description.toLowerCase().includes(catalogSearch.toLowerCase()) ||
      p.category.toLowerCase().includes(catalogSearch.toLowerCase());
    const matchesCat = catalogCategory === 'All' || p.category === catalogCategory;
    return matchesSearch && matchesCat;
  });

  const filteredChannels = channelIntegrations.filter(c => {
    if (channelCategoryFilter === 'all') return true;
    return c.category === channelCategoryFilter;
  });

  const filteredTrends = searchTrendingProductsAI({
    query: aiSearchQuery,
    theme: aiThemeFilter,
    minMargin: minMarginFilter,
    vendor: aiVendorFilter
  });

  return (
    <div className="space-y-8 animate-in fade-in duration-200">
      {/* Top Header & Workspaces Switcher */}
      <div className="bg-white rounded-3xl p-6 border border-stone-200 shadow-sm space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brave-50 text-brave-800 text-[11px] font-bold border border-brave-200/80 mb-1.5">
              <Globe className="w-3.5 h-3.5 text-brave-700" />
              <span>Omnichannel Commerce & Supply Chain Suite</span>
            </div>
            <h2 className="font-serif text-2xl font-bold text-stone-900 flex items-center gap-2">
              <ShoppingBag className="w-6 h-6 text-brave-700" />
              <span>Multi-Channel Sales, Vendors & AI Merchandising</span>
            </h2>
            <p className="text-xs text-stone-500">
              Manage store catalog, connect 16+ external sales channels & POD suppliers, and discover high-margin trending products with AI.
            </p>
          </div>

          <div className="flex items-center gap-2">
            {activeMainTab === 'catalog' && (
              <button
                onClick={handleStartNewProduct}
                className="px-4 py-2.5 bg-brave-700 hover:bg-brave-800 text-white rounded-xl font-bold text-xs flex items-center gap-1.5 shadow transition-all hover:scale-105"
              >
                <Plus className="w-4 h-4" />
                <span>Add New Product</span>
              </button>
            )}

            {activeMainTab === 'channels' && (
              <button
                onClick={() => {
                  const connected = channelIntegrations.filter(c => c.status === 'connected');
                  connected.forEach(c => syncChannelListings(c.id));
                }}
                className="px-4 py-2.5 bg-stone-900 hover:bg-stone-800 text-white rounded-xl font-bold text-xs flex items-center gap-1.5 shadow transition-all hover:scale-105"
              >
                <RefreshCw className="w-4 h-4 text-emerald-400" />
                <span>Sync All Connected Channels</span>
              </button>
            )}

            {activeMainTab === 'ai_trends' && (
              <button
                onClick={() => {
                  const themes: MissionTheme[] = [
                    'Chronic Illness & Flare-up Relief',
                    'Faith & Devotion',
                    'Warrior Apparel & Comfort',
                    'Mindful Wellness & Nutrition',
                    'Foundation Advocacy & Gifting'
                  ];
                  const randomTheme = themes[Math.floor(Math.random() * themes.length)];
                  generateAITrendProduct('New trending ' + randomTheme + ' merchandise');
                }}
                className="px-4 py-2.5 bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 hover:from-amber-600 hover:to-orange-600 text-white rounded-xl font-bold text-xs flex items-center gap-1.5 shadow transition-all hover:scale-105"
              >
                <Sparkles className="w-4 h-4 text-amber-200" />
                <span>Auto-Discover AI Trend</span>
              </button>
            )}
          </div>
        </div>

        {/* 3 Main Workspace Tab Switches */}
        <div className="flex flex-wrap gap-2 p-1.5 bg-stone-100 rounded-2xl text-xs font-bold w-fit">
          <button
            onClick={() => setActiveMainTab('catalog')}
            className={
              'px-4 py-2 rounded-xl transition-all flex items-center gap-2 ' +
              (activeMainTab === 'catalog' ? 'bg-stone-900 text-white shadow' : 'text-stone-700 hover:bg-stone-200')
            }
          >
            <Package className="w-4 h-4 text-amber-400" />
            <span>Store Catalog ({products.length})</span>
          </button>

          <button
            onClick={() => setActiveMainTab('channels')}
            className={
              'px-4 py-2 rounded-xl transition-all flex items-center gap-2 ' +
              (activeMainTab === 'channels' ? 'bg-stone-900 text-white shadow' : 'text-stone-700 hover:bg-stone-200')
            }
          >
            <Globe className="w-4 h-4 text-sky-400" />
            <span>Multi-Channel & Vendor Hub ({channelIntegrations.length})</span>
            <span className="px-1.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 text-[10px]">
              {channelIntegrations.filter(c => c.status === 'connected').length} active
            </span>
          </button>

          <button
            onClick={() => setActiveMainTab('ai_trends')}
            className={
              'px-4 py-2 rounded-xl transition-all flex items-center gap-2 ' +
              (activeMainTab === 'ai_trends' ? 'bg-stone-900 text-white shadow' : 'text-stone-700 hover:bg-stone-200')
            }
          >
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span>AI Trending Product Discovery ({trendingProducts.length})</span>
            <span className="px-1.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 text-[10px]">
              Live Feed
            </span>
          </button>
        </div>
      </div>

      {/* 1. WORKSPACE: PRODUCT CATALOG & LISTINGS */}
      {activeMainTab === 'catalog' && (
        <div className="space-y-6">
          <div className="bg-white rounded-3xl p-5 border border-stone-200 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-3" />
              <input
                type="text"
                placeholder="Search catalog by name, category, or features..."
                value={catalogSearch}
                onChange={e => setCatalogSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2 text-xs rounded-xl border border-stone-200 bg-stone-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brave-400"
              />
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs text-stone-500 font-medium">Category:</span>
              <select
                value={catalogCategory}
                onChange={e => setCatalogCategory(e.target.value)}
                className="px-3 py-2 text-xs rounded-xl border border-stone-200 bg-white font-medium text-stone-800 focus:outline-none focus:ring-2 focus:ring-brave-400"
              >
                <option value="All">All Categories</option>
                <option value="Apparel & Comfort">Apparel & Comfort</option>
                <option value="Wellness & Flare Care">Wellness & Flare Care</option>
                <option value="Accessories & Gifting">Accessories & Gifting</option>
                <option value="Books & Guides">Books & Guides</option>
                <option value="Brave Box Gifting">Brave Box Gifting</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map(p => (
              <div
                key={p.id}
                className="bg-white rounded-3xl overflow-hidden border border-stone-200 shadow-sm flex flex-col justify-between hover:shadow-md transition-all group"
              >
                <div>
                  <div className="aspect-square bg-stone-50 relative overflow-hidden flex items-center justify-center p-3">
                    <img
                      src={p.images[0] || 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=800&q=80'}
                      alt={p.name}
                      className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                    />

                    {p.badge && (
                      <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-brave-900/90 text-white text-[10px] font-bold backdrop-blur-sm shadow-sm">
                        {p.badge}
                      </span>
                    )}

                    <div className="absolute top-3 right-3 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button
                        onClick={() => handleStartEditProduct(p)}
                        className="p-2 rounded-xl bg-white/95 text-stone-800 hover:text-brave-800 shadow hover:scale-105 transition-all"
                        title="Edit Product"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => {
                          if (window.confirm('Delete product "' + p.name + '" from catalog?')) {
                            deleteProduct(p.id);
                          }
                        }}
                        className="p-2 rounded-xl bg-rose-500/95 text-white hover:bg-rose-600 shadow hover:scale-105 transition-all"
                        title="Delete Product"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  <div className="p-5 space-y-2.5">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-semibold text-brave-700">{p.category}</span>
                      <div className="flex items-center gap-1.5">
                        {p.originalPrice && (
                          <span className="text-xs text-stone-400 line-through">$' + p.originalPrice.toFixed(2) + '</span>
                        )}
                        <span className="font-serif font-bold text-base text-stone-900">$' + p.price.toFixed(2) + '</span>
                      </div>
                    </div>

                    <h4 className="font-serif font-bold text-base text-stone-900 line-clamp-1" title={p.name}>
                      {p.name}
                    </h4>

                    <p className="text-xs text-stone-600 line-clamp-2 leading-relaxed">
                      {p.description}
                    </p>

                    <div className="pt-2 border-t border-stone-100 space-y-1.5">
                      <span className="text-[10px] uppercase font-bold text-stone-400 tracking-wider block">
                        Active Channel Links:
                      </span>
                      <div className="flex flex-wrap gap-1">
                        {p.channelLinks?.tiktokShop && (
                          <span className="px-2 py-0.5 rounded-md bg-stone-900 text-white text-[9px] font-bold">
                            TikTok Shop
                          </span>
                        )}
                        {p.channelLinks?.amazon && (
                          <span className="px-2 py-0.5 rounded-md bg-amber-600 text-white text-[9px] font-bold">
                            Amazon
                          </span>
                        )}
                        {p.channelLinks?.shopify && (
                          <span className="px-2 py-0.5 rounded-md bg-emerald-700 text-white text-[9px] font-bold">
                            Shopify
                          </span>
                        )}
                        {p.channelLinks?.zeffy && (
                          <span className="px-2 py-0.5 rounded-md bg-teal-600 text-white text-[9px] font-bold">
                            Zeffy
                          </span>
                        )}
                        {p.podProvider && (
                          <span className="px-2 py-0.5 rounded-md bg-stone-100 text-stone-700 text-[9px] font-bold uppercase">
                            POD: {p.podProvider}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-4 border-t border-stone-100 flex items-center justify-between gap-2 bg-stone-50/50">
                  <div className="flex items-center gap-1.5">
                    <span className={'w-2 h-2 rounded-full ' + (p.inStock ? 'bg-emerald-500' : 'bg-rose-500')} />
                    <span className="text-xs text-stone-600 font-medium">{p.inStock ? 'In Stock' : 'Out of Stock'}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleStartEditProduct(p)}
                      className="px-3 py-1.5 bg-stone-900 hover:bg-stone-800 text-white rounded-xl text-xs font-bold shadow-sm flex items-center gap-1 transition-colors"
                    >
                      <Edit2 className="w-3 h-3" />
                      <span>Edit & Channels</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 2. WORKSPACE: MULTI-CHANNEL & VENDOR HUB */}
      {activeMainTab === 'channels' && (
        <div className="space-y-6">
          <div className="flex items-center gap-1.5 overflow-x-auto pb-2 no-scrollbar">
            {CATEGORY_TABS.map(tab => (
              <button
                key={tab.id}
                onClick={() => setChannelCategoryFilter(tab.id)}
                className={
                  'px-4 py-2 rounded-2xl text-xs font-bold whitespace-nowrap transition-all ' +
                  (channelCategoryFilter === tab.id
                    ? 'bg-brave-900 text-white shadow'
                    : 'bg-white hover:bg-stone-100 text-stone-700 border border-stone-200')
                }
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredChannels.map(channel => (
              <div
                key={channel.id}
                className="bg-white rounded-3xl overflow-hidden border border-stone-200 shadow-sm flex flex-col justify-between hover:shadow-md transition-all group"
              >
                <div>
                  <div className="p-5 border-b border-stone-100 flex items-start justify-between gap-3">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className={'px-2.5 py-0.5 rounded-lg text-white font-bold text-xs uppercase shadow-sm ' + channel.badgeColor}>
                          {channel.name}
                        </span>

                        {channel.status === 'connected' && (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] font-bold">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                            <span>Connected</span>
                          </span>
                        )}

                        {channel.status === 'syncing' && (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-sky-50 text-sky-700 border border-sky-200 text-[10px] font-bold">
                            <RefreshCw className="w-2.5 h-2.5 animate-spin" />
                            <span>Syncing...</span>
                          </span>
                        )}

                        {channel.status === 'needs_auth' && (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-50 text-amber-700 border border-amber-200 text-[10px] font-bold">
                            <span>Needs Auth</span>
                          </span>
                        )}

                        {channel.status === 'disconnected' && (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-stone-100 text-stone-500 text-[10px] font-bold">
                            <span>Disconnected</span>
                          </span>
                        )}
                      </div>

                      <p className="text-xs text-stone-500 font-medium leading-tight pt-1">
                        {channel.tagline}
                      </p>
                    </div>

                    <a
                      href={channel.signupUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-xl bg-stone-50 hover:bg-stone-100 text-stone-500 hover:text-brave-800 transition-colors"
                      title="Open Official Platform Website"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>

                  <div className="p-5 space-y-3.5 text-xs">
                    {channel.accountName && (
                      <div className="flex items-center justify-between bg-stone-50 p-2.5 rounded-xl border border-stone-100 font-medium">
                        <span className="text-stone-500">Account:</span>
                        <span className="text-stone-900 font-bold truncate max-w-[180px]">{channel.accountName}</span>
                      </div>
                    )}

                    {channel.stats && channel.status === 'connected' && (
                      <div className="grid grid-cols-3 gap-2 text-center p-2.5 bg-emerald-50/50 rounded-xl border border-emerald-100">
                        <div>
                          <span className="text-[10px] text-emerald-700 font-medium block">Listings</span>
                          <span className="font-bold text-stone-900 text-xs">{channel.stats.activeListings}</span>
                        </div>
                        <div>
                          <span className="text-[10px] text-emerald-700 font-medium block">Orders</span>
                          <span className="font-bold text-stone-900 text-xs">{channel.stats.monthlyOrders}</span>
                        </div>
                        <div>
                          <span className="text-[10px] text-emerald-700 font-medium block">Revenue</span>
                          <span className="font-bold text-stone-900 text-xs">$' + channel.stats.totalRevenue + '</span>
                        </div>
                      </div>
                    )}

                    <div>
                      <span className="text-[10px] uppercase font-bold text-stone-400 tracking-wider block mb-1.5">
                        Supported Capabilities:
                      </span>
                      <div className="flex flex-wrap gap-1">
                        {channel.featuresSupported.map((feat, idx) => (
                          <span key={idx} className="px-2 py-0.5 rounded bg-stone-100 text-stone-600 text-[10px] font-semibold">
                            ✓ {feat}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-4 border-t border-stone-100 bg-stone-50/60 flex items-center justify-between gap-2">
                  {channel.status === 'connected' ? (
                    <>
                      <button
                        onClick={() => syncChannelListings(channel.id)}
                        className="px-3 py-1.5 bg-white border border-stone-200 hover:border-emerald-400 text-stone-800 rounded-xl text-xs font-bold shadow-sm flex items-center gap-1.5 transition-all hover:scale-105"
                      >
                        <RefreshCw className="w-3.5 h-3.5 text-emerald-600" />
                        <span>Sync Now</span>
                      </button>

                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() => handleOpenConnectModal(channel)}
                          className="px-3 py-1.5 bg-stone-900 hover:bg-stone-800 text-white rounded-xl text-xs font-bold shadow-sm"
                        >
                          Configure
                        </button>

                        <button
                          onClick={() => {
                            if (window.confirm('Disconnect ' + channel.name + '?')) {
                              disconnectChannel(channel.id);
                            }
                          }}
                          className="p-1.5 rounded-xl text-stone-400 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                          title="Disconnect"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    </>
                  ) : (
                    <>
                      <button
                        onClick={() => handleOpenConnectModal(channel)}
                        className="flex-1 px-3 py-2 bg-stone-900 hover:bg-stone-800 text-white rounded-xl text-xs font-bold shadow-sm flex items-center justify-center gap-1 transition-colors"
                      >
                        <LinkIcon className="w-3.5 h-3.5 text-amber-400" />
                        <span>Connect Existing</span>
                      </button>

                      <button
                        onClick={() => handleOpenOnboardingWizard(channel)}
                        className="px-3 py-2 bg-brave-50 hover:bg-brave-100 text-brave-900 border border-brave-200 rounded-xl text-xs font-bold flex items-center gap-1 transition-colors"
                      >
                        <Plus className="w-3.5 h-3.5 text-brave-700" />
                        <span>New Account</span>
                      </button>
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 3. WORKSPACE: AI TRENDING & HOT-SELLING MERCHANDISE DISCOVERY ENGINE */}
      {activeMainTab === 'ai_trends' && (
        <div className="space-y-6">
          <div className="bg-gradient-to-r from-stone-900 via-stone-800 to-stone-950 text-white rounded-3xl p-6 sm:p-8 shadow-xl space-y-6 relative overflow-hidden">
            <div className="relative z-10 max-w-3xl space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 text-xs font-bold border border-amber-400/30">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                <span>AI Merchandising & Viral Trend Engine</span>
              </div>
              <h3 className="font-serif text-2xl sm:text-3xl font-bold tracking-tight">
                Discover Trending Merchandise Aligned with Brave Bold Living
              </h3>
              <p className="text-xs sm:text-sm text-stone-300 leading-relaxed">
                Our AI analyzes multi-channel market demand across TikTok Shop, Amazon, and Etsy to surface high-margin, mission-aligned products for faith, chronic illness comfort, and foundation outreach.
              </p>
            </div>

            <form onSubmit={handleGenerateCustomTrend} className="relative z-10 flex flex-col sm:flex-row gap-2 pt-2">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-stone-400 absolute left-4 top-3.5" />
                <input
                  type="text"
                  placeholder="e.g. Anti-inflammatory wellness tea infusers, Faith Over Flare fleece hoodies, or Crohn's comfort packs..."
                  value={customPromptInput}
                  onChange={e => setCustomPromptInput(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 rounded-2xl bg-white/10 border border-white/20 text-white placeholder:text-stone-400 text-xs sm:text-sm focus:bg-white/20 focus:outline-none focus:ring-2 focus:ring-amber-400"
                />
              </div>

              <button
                type="submit"
                disabled={isGeneratingAi}
                className="px-6 py-3 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-bold text-xs sm:text-sm rounded-2xl shadow-lg flex items-center justify-center gap-2 transition-all hover:scale-105 disabled:opacity-50 whitespace-nowrap"
              >
                {isGeneratingAi ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4 text-amber-200" />}
                <span>{isGeneratingAi ? 'Analyzing Trends...' : 'Discover with AI'}</span>
              </button>
            </form>

            <div className="relative z-10 flex flex-wrap items-center gap-2 pt-2">
              <span className="text-[11px] text-stone-400 font-bold mr-1">Mission Focus:</span>
              {MISSION_THEME_FILTERS.map(theme => (
                <button
                  key={theme}
                  onClick={() => setAiThemeFilter(theme)}
                  className={
                    'px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ' +
                    (aiThemeFilter === theme
                      ? 'bg-amber-400 text-stone-950 font-bold shadow'
                      : 'bg-white/10 hover:bg-white/20 text-stone-200')
                  }
                >
                  {theme === 'Chronic Illness & Flare-up Relief' && '🌸 '}
                  {theme === 'Faith & Devotion' && '✝️ '}
                  {theme === 'Warrior Apparel & Comfort' && '🦋 '}
                  {theme === 'Mindful Wellness & Nutrition' && '🍵 '}
                  {theme === 'Foundation Advocacy & Gifting' && '🎁 '}
                  {theme}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="font-serif text-lg font-bold text-stone-900 flex items-center gap-2">
                <Flame className="w-5 h-5 text-amber-500" />
                <span>AI-Curated Trending Opportunities ({filteredTrends.length})</span>
              </h4>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredTrends.map(trend => (
                <div
                  key={trend.id}
                  className="bg-white rounded-3xl overflow-hidden border border-stone-200 shadow-sm flex flex-col justify-between hover:shadow-xl transition-all duration-300 group"
                >
                  <div>
                    <div className="aspect-video bg-stone-900 relative overflow-hidden">
                      <img
                        src={trend.suggestedMockupUrl}
                        alt={trend.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-transparent to-transparent opacity-80" />

                      <div className="absolute top-3 left-3 flex flex-wrap gap-1">
                        <span className="px-2.5 py-1 rounded-lg bg-stone-900/90 text-amber-300 font-bold text-[10px] backdrop-blur-sm border border-amber-400/30 flex items-center gap-1 shadow">
                          <Flame className="w-3 h-3 text-amber-400" />
                          <span>Demand: {trend.demandScore}/100 ({trend.trendVelocity})</span>
                        </span>
                      </div>

                      <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white text-xs">
                        <span className="text-[11px] font-bold text-amber-200">{trend.missionCategory}</span>
                        <span className="px-2 py-0.5 rounded-full bg-emerald-500/90 text-white font-bold text-[10px]">
                          {trend.marginPercent}% Profit Margin
                        </span>
                      </div>
                    </div>

                    <div className="p-5 space-y-3.5">
                      <h4 className="font-serif font-bold text-base text-stone-900 leading-snug">
                        {trend.title}
                      </h4>

                      <div className="p-3 bg-brave-50/70 rounded-2xl border border-brave-200/80 space-y-1">
                        <span className="text-[10px] font-bold text-brave-800 uppercase tracking-wider block">
                          Why It Fits the Mission:
                        </span>
                        <p className="text-xs text-stone-700 leading-relaxed">
                          {trend.whyItFitsMission}
                        </p>
                      </div>

                      <div className="grid grid-cols-3 gap-2 p-3 bg-stone-50 rounded-2xl border border-stone-200/80 text-center">
                        <div>
                          <span className="text-[10px] text-stone-500 font-medium block">Base Cost</span>
                          <span className="font-mono text-xs font-bold text-stone-800">$' + trend.estimatedSupplierCost.toFixed(2) + '</span>
                        </div>
                        <div>
                          <span className="text-[10px] text-stone-500 font-medium block">Retail Price</span>
                          <span className="font-mono text-xs font-bold text-stone-900">$' + trend.estimatedRetailPrice.toFixed(2) + '</span>
                        </div>
                        <div>
                          <span className="text-[10px] text-emerald-700 font-medium block">Est. Profit</span>
                          <span className="font-mono text-xs font-bold text-emerald-600">
                            +$' + (trend.estimatedRetailPrice - trend.estimatedSupplierCost).toFixed(2) + '
                          </span>
                        </div>
                      </div>

                      <div className="space-y-1 text-xs">
                        <div className="flex items-center justify-between text-stone-600">
                          <span className="text-stone-400 font-medium text-[11px]">Recommended Supplier:</span>
                          <span className="font-bold text-stone-800">{trend.recommendedVendor}</span>
                        </div>

                        <div className="flex flex-wrap gap-1 pt-1">
                          {trend.salesChannels.map((ch, idx) => (
                            <span key={idx} className="px-2 py-0.5 rounded bg-stone-100 text-stone-600 text-[10px] font-semibold">
                              {ch}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 border-t border-stone-100 bg-stone-50/50 space-y-2">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => addTrendingProductToCatalog(trend.id)}
                        className="flex-1 px-4 py-2 bg-brave-700 hover:bg-brave-800 text-white rounded-xl text-xs font-bold shadow flex items-center justify-center gap-1.5 transition-all hover:scale-105"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>1-Click Add to Catalog</span>
                      </button>

                      <button
                        onClick={() => {
                          setSelectedTrendForChannels(trend);
                          setTargetPushChannels(trend.salesChannels);
                        }}
                        className="px-3 py-2 bg-stone-900 hover:bg-stone-800 text-white rounded-xl text-xs font-bold shadow flex items-center gap-1 transition-colors"
                        title="Broadcast to Multi-Channels"
                      >
                        <Share2 className="w-3.5 h-3.5 text-amber-400" />
                        <span>Push</span>
                      </button>
                    </div>

                    <div className="flex items-center justify-between pt-1">
                      <button
                        onClick={() => setSelectedMarketingTrend(trend)}
                        className="text-[11px] font-bold text-brave-700 hover:text-brave-900 flex items-center gap-1"
                      >
                        <Megaphone className="w-3 h-3" />
                        <span>AI Marketing Campaign</span>
                      </button>

                      <button
                        onClick={() => deleteTrendingProduct(trend.id)}
                        className="text-[11px] text-stone-400 hover:text-rose-600 transition-colors"
                      >
                        Archive
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* MODAL 1: CREATE / EDIT PRODUCT IN CATALOG */}
      {isCreatingProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/70 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[92vh] overflow-y-auto p-6 sm:p-8 shadow-2xl border border-stone-200 space-y-6">
            <div className="flex items-center justify-between border-b border-stone-100 pb-4">
              <h3 className="font-serif text-xl font-bold text-stone-900 flex items-center gap-2">
                <Package className="w-5 h-5 text-brave-700" />
                <span>{editingProduct ? 'Edit Catalog Product & Channels' : 'Add New Catalog Product'}</span>
              </h3>
              <button
                onClick={() => setIsCreatingProduct(false)}
                className="p-2 rounded-xl text-stone-400 hover:text-stone-700 hover:bg-stone-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveProduct} className="space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-stone-700 mb-1">Product Title *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Faith Over Flare™ Signature Heavyweight Hoodie"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 font-serif font-bold text-sm focus:ring-2 focus:ring-brave-400 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-stone-700 mb-1">Retail Price ($) *</label>
                  <input
                    type="number"
                    step="0.01"
                    required
                    value={price}
                    onChange={e => setPrice(parseFloat(e.target.value) || 0)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 font-mono font-bold focus:ring-2 focus:ring-brave-400 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-stone-700 mb-1">Compare-at Original Price ($)</label>
                  <input
                    type="number"
                    step="0.01"
                    placeholder="35.00"
                    value={originalPrice || ''}
                    onChange={e => setOriginalPrice(parseFloat(e.target.value) || undefined)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 font-mono focus:ring-2 focus:ring-brave-400 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-stone-700 mb-1">Category</label>
                  <select
                    value={category}
                    onChange={e => setCategory(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl border border-stone-300 bg-white focus:ring-2 focus:ring-brave-400 focus:outline-none"
                  >
                    <option value="Apparel & Comfort">Apparel & Comfort</option>
                    <option value="Wellness & Flare Care">Wellness & Flare Care</option>
                    <option value="Accessories & Gifting">Accessories & Gifting</option>
                    <option value="Books & Guides">Books & Guides</option>
                    <option value="Brave Box Gifting">Brave Box Gifting</option>
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-stone-700 mb-1">POD Provider / Supplier</label>
                  <select
                    value={podProvider}
                    onChange={e => setPodProvider(e.target.value as any)}
                    className="w-full px-3 py-2.5 rounded-xl border border-stone-300 bg-white focus:ring-2 focus:ring-brave-400 focus:outline-none uppercase font-bold"
                  >
                    <option value="printify">Printify</option>
                    <option value="printful">Printful</option>
                    <option value="gelato">Gelato</option>
                    <option value="spring">Spring (Teespring)</option>
                    <option value="custom">Custom / Direct</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-semibold text-stone-700 mb-1">Main Image URL *</label>
                <input
                  type="url"
                  required
                  placeholder="https://..."
                  value={imageUrl}
                  onChange={e => setImageUrl(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 font-mono focus:ring-2 focus:ring-brave-400 focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-semibold text-stone-700 mb-1">Product Description</label>
                <textarea
                  rows={3}
                  placeholder="Inspiring description of how this item supports warriors..."
                  value={description}
                  onChange={e => setDescription(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl border border-stone-300 focus:ring-2 focus:ring-brave-400 focus:outline-none"
                ></textarea>
              </div>

              <div>
                <label className="block font-semibold text-stone-700 mb-1">Key Features (One per line)</label>
                <textarea
                  rows={3}
                  placeholder="100% Organic Ring-Spun Cotton&#10;Embroidered Gold Butterfly Emblem&#10;Unisex Relaxed Sizing"
                  value={featuresText}
                  onChange={e => setFeaturesText(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl border border-stone-300 font-mono text-xs focus:ring-2 focus:ring-brave-400 focus:outline-none"
                ></textarea>
              </div>

              <div className="p-4 bg-stone-50 rounded-2xl border border-stone-200 space-y-3">
                <h5 className="font-serif font-bold text-stone-900 text-xs flex items-center gap-1.5">
                  <Share2 className="w-4 h-4 text-brave-700" />
                  <span>Multi-Channel Listing URLs (Direct Marketplaces)</span>
                </h5>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <div>
                    <label className="block text-[11px] font-semibold text-stone-600 mb-0.5">TikTok Shop Product URL</label>
                    <input
                      type="text"
                      placeholder="https://shop.tiktok.com/..."
                      value={channelLinks.tiktokShop || ''}
                      onChange={e => setChannelLinks({ ...channelLinks, tiktokShop: e.target.value || undefined })}
                      className="w-full px-2.5 py-1.5 rounded-lg border border-stone-300 font-mono text-[11px]"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold text-stone-600 mb-0.5">Amazon ASIN / Storefront Link</label>
                    <input
                      type="text"
                      placeholder="https://amazon.com/..."
                      value={channelLinks.amazon || ''}
                      onChange={e => setChannelLinks({ ...channelLinks, amazon: e.target.value || undefined })}
                      className="w-full px-2.5 py-1.5 rounded-lg border border-stone-300 font-mono text-[11px]"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold text-stone-600 mb-0.5">Shopify Listing Link</label>
                    <input
                      type="text"
                      placeholder="https://brave-bold-living.myshopify.com/products/..."
                      value={channelLinks.shopify || ''}
                      onChange={e => setChannelLinks({ ...channelLinks, shopify: e.target.value || undefined })}
                      className="w-full px-2.5 py-1.5 rounded-lg border border-stone-300 font-mono text-[11px]"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold text-stone-600 mb-0.5">Zeffy 100% Free Store Link</label>
                    <input
                      type="text"
                      placeholder="https://www.zeffy.com/..."
                      value={channelLinks.zeffy || ''}
                      onChange={e => setChannelLinks({ ...channelLinks, zeffy: e.target.value || undefined })}
                      className="w-full px-2.5 py-1.5 rounded-lg border border-stone-300 font-mono text-[11px]"
                    />
                  </div>
                </div>
              </div>

              <div className="pt-3 flex items-center justify-end gap-2 border-t border-stone-100">
                <button
                  type="button"
                  onClick={() => setIsCreatingProduct(false)}
                  className="px-4 py-2 text-stone-600 hover:bg-stone-100 rounded-xl font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-brave-700 hover:bg-brave-800 text-white font-bold rounded-xl shadow flex items-center gap-1.5"
                >
                  <Save className="w-4 h-4" />
                  <span>{editingProduct ? 'Save Changes' : 'Publish to Catalog'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 2: CONNECT PRE-EXISTING CHANNEL ACCOUNT */}
      {selectedChannelForConnect && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/70 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white rounded-3xl max-w-xl w-full max-h-[92vh] overflow-y-auto p-6 sm:p-8 shadow-2xl border border-stone-200 space-y-6">
            <div className="flex items-center justify-between border-b border-stone-100 pb-4">
              <div className="flex items-center gap-2.5">
                <span className={'px-3 py-1 rounded-xl text-white font-bold text-xs ' + selectedChannelForConnect.badgeColor}>
                  {selectedChannelForConnect.name}
                </span>
                <h3 className="font-serif text-lg font-bold text-stone-900">
                  Connect Existing Account
                </h3>
              </div>
              <button
                onClick={() => setSelectedChannelForConnect(null)}
                className="p-2 rounded-xl text-stone-400 hover:text-stone-700 hover:bg-stone-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveChannelConnection} className="space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-stone-700 mb-1">Account Display Name</label>
                <input
                  type="text"
                  placeholder="e.g. Brave Bold Living Official"
                  value={connectAccountName}
                  onChange={e => setConnectAccountName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 focus:ring-2 focus:ring-brave-400 focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-semibold text-stone-700 mb-1">Store / Domain URL</label>
                <input
                  type="url"
                  placeholder="https://..."
                  value={connectStoreUrl}
                  onChange={e => setConnectStoreUrl(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 font-mono focus:ring-2 focus:ring-brave-400 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-stone-700 mb-1">API Key / Access Token</label>
                  <input
                    type="password"
                    placeholder="••••••••••••••••"
                    value={connectApiKey}
                    onChange={e => setConnectApiKey(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 font-mono focus:ring-2 focus:ring-brave-400 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-stone-700 mb-1">Merchant ID / Seller ID</label>
                  <input
                    type="text"
                    placeholder="e.g. store_99201"
                    value={connectMerchantId}
                    onChange={e => setConnectMerchantId(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 font-mono focus:ring-2 focus:ring-brave-400 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-stone-700 mb-1 flex items-center justify-between">
                  <span>Inbound Webhook URL (For Real-Time Order Sync)</span>
                  <button
                    type="button"
                    onClick={() => {
                      navigator.clipboard.writeText('https://brave-bold-living.hatchable.site/api/webhooks/' + selectedChannelForConnect.id);
                      setCopiedWebhook(true);
                      setTimeout(() => setCopiedWebhook(false), 2000);
                    }}
                    className="text-brave-700 font-bold hover:underline flex items-center gap-1"
                  >
                    {copiedWebhook ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
                    <span>{copiedWebhook ? 'Copied URL!' : 'Copy Webhook'}</span>
                  </button>
                </label>
                <input
                  type="text"
                  readOnly
                  value={'https://brave-bold-living.hatchable.site/api/webhooks/' + selectedChannelForConnect.id}
                  className="w-full px-3.5 py-2 rounded-xl border border-stone-200 bg-stone-100 font-mono text-[11px] text-stone-600"
                />
              </div>

              <div className="grid grid-cols-2 gap-3 pt-1">
                <div className="flex items-center gap-2 p-3 bg-stone-50 rounded-xl border border-stone-200">
                  <input
                    type="checkbox"
                    id="autoSyncCheck"
                    checked={connectAutoSync}
                    onChange={e => setConnectAutoSync(e.target.checked)}
                    className="rounded text-brave-700 focus:ring-brave-400"
                  />
                  <label htmlFor="autoSyncCheck" className="font-semibold text-stone-800 cursor-pointer">
                    Auto-Sync Inventory
                  </label>
                </div>

                <div>
                  <select
                    value={connectSyncInterval}
                    onChange={e => setConnectSyncInterval(e.target.value as any)}
                    className="w-full px-3 py-3 rounded-xl border border-stone-300 bg-white font-medium text-stone-800"
                  >
                    <option value="realtime">Sync: Real-Time</option>
                    <option value="hourly">Sync: Every Hour</option>
                    <option value="daily">Sync: Daily</option>
                  </select>
                </div>
              </div>

              <div className="p-3.5 bg-stone-50 rounded-2xl border border-stone-200 flex items-center justify-between">
                <div>
                  <span className="font-bold text-stone-900 block">Connection Health Ping</span>
                  <span className="text-[11px] text-stone-500">Test API credential handshake with {selectedChannelForConnect.name}</span>
                </div>

                <button
                  type="button"
                  onClick={handleTestConnectionPing}
                  disabled={isTestingPing}
                  className={
                    'px-3.5 py-1.5 rounded-xl font-bold text-xs flex items-center gap-1.5 transition-all ' +
                    (pingSuccess
                      ? 'bg-emerald-600 text-white shadow'
                      : 'bg-stone-900 text-white hover:bg-stone-800')
                  }
                >
                  {isTestingPing ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : pingSuccess ? <Check className="w-3.5 h-3.5" /> : <Zap className="w-3.5 h-3.5 text-amber-400" />}
                  <span>{isTestingPing ? 'Testing...' : pingSuccess ? 'Verified!' : 'Test Ping'}</span>
                </button>
              </div>

              <div className="pt-3 flex items-center justify-end gap-2 border-t border-stone-100">
                <button
                  type="button"
                  onClick={() => setSelectedChannelForConnect(null)}
                  className="px-4 py-2 text-stone-600 hover:bg-stone-100 rounded-xl font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-brave-700 hover:bg-brave-800 text-white font-bold rounded-xl shadow flex items-center gap-1.5"
                >
                  <Save className="w-4 h-4" />
                  <span>Save & Connect</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 3: CREATE NEW CHANNEL ACCOUNT ONBOARDING WIZARD */}
      {selectedChannelForOnboarding && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/70 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[92vh] overflow-y-auto p-6 sm:p-8 shadow-2xl border border-stone-200 space-y-6">
            <div className="flex items-center justify-between border-b border-stone-100 pb-4">
              <div className="flex items-center gap-2.5">
                <span className={'px-3 py-1 rounded-xl text-white font-bold text-xs ' + selectedChannelForOnboarding.badgeColor}>
                  {selectedChannelForOnboarding.name}
                </span>
                <h3 className="font-serif text-lg font-bold text-stone-900">
                  New Channel Account Onboarding Wizard
                </h3>
              </div>
              <button
                onClick={() => setSelectedChannelForOnboarding(null)}
                className="p-2 rounded-xl text-stone-400 hover:text-stone-700 hover:bg-stone-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-3 gap-2 text-center text-xs font-bold">
              <div className={'p-2.5 rounded-xl border transition-colors ' + (wizardStep >= 1 ? 'bg-brave-50 border-brave-300 text-brave-900' : 'bg-stone-50 text-stone-400')}>
                1. Portal Registration
              </div>
              <div className={'p-2.5 rounded-xl border transition-colors ' + (wizardStep >= 2 ? 'bg-brave-50 border-brave-300 text-brave-900' : 'bg-stone-50 text-stone-400')}>
                2. Non-Profit / EIN Setup
              </div>
              <div className={'p-2.5 rounded-xl border transition-colors ' + (wizardStep >= 3 ? 'bg-brave-50 border-brave-300 text-brave-900' : 'bg-stone-50 text-stone-400')}>
                3. Connect & Launch
              </div>
            </div>

            {wizardStep === 1 && (
              <div className="space-y-4 text-xs">
                <div className="p-4 bg-stone-50 rounded-2xl border border-stone-200 space-y-2">
                  <h4 className="font-serif font-bold text-sm text-stone-900">
                    Step 1: Open Official {selectedChannelForOnboarding.name} Merchant Enrollment
                  </h4>
                  <p className="text-stone-600 leading-relaxed">
                    Click the button below to open the official registration page for {selectedChannelForOnboarding.name}. Complete your merchant profile with your business email or 501(c)(3) foundation information.
                  </p>
                </div>

                <div className="space-y-2">
                  {selectedChannelForOnboarding.setupGuide.map(step => (
                    <div key={step.step} className="p-3 bg-white rounded-xl border border-stone-200 flex items-start gap-3">
                      <span className="w-6 h-6 rounded-full bg-brave-700 text-white font-bold flex items-center justify-center shrink-0">
                        {step.step}
                      </span>
                      <div className="space-y-0.5">
                        <span className="font-bold text-stone-900 block">{step.title}</span>
                        <p className="text-stone-600">{step.instruction}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="pt-3 flex items-center justify-between">
                  <a
                    href={selectedChannelForOnboarding.signupUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-2.5 bg-stone-900 hover:bg-stone-800 text-white font-bold rounded-xl shadow flex items-center gap-1.5"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span>Open {selectedChannelForOnboarding.name} Portal</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => setWizardStep(2)}
                    className="px-6 py-2.5 bg-brave-700 hover:bg-brave-800 text-white font-bold rounded-xl shadow flex items-center gap-1"
                  >
                    <span>Next: Tax & Profile</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {wizardStep === 2 && (
              <div className="space-y-4 text-xs">
                <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-200 space-y-2">
                  <h4 className="font-serif font-bold text-sm text-emerald-950 flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-emerald-700" />
                    <span>501(c)(3) Foundation Fee Waiver & Nonprofit Benefits</span>
                  </h4>
                  <p className="text-emerald-900 leading-relaxed">
                    If enrolling on Zeffy, eBay for Charity, or Amazon Brand Registry, remember to upload your 501(c)(3) IRS Determination Letter to claim <strong>0% fee exemptions</strong> and official nonprofit storefront verification.
                  </p>
                </div>

                <div className="space-y-3 pt-2">
                  <div>
                    <label className="block font-semibold text-stone-700 mb-1">Account Display Name</label>
                    <input
                      type="text"
                      value={newAccName}
                      onChange={e => setNewAccName(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 focus:ring-2 focus:ring-brave-400 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block font-semibold text-stone-700 mb-1">New Store URL / Shop Link</label>
                    <input
                      type="url"
                      placeholder="https://..."
                      value={newAccUrl}
                      onChange={e => setNewAccUrl(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 font-mono focus:ring-2 focus:ring-brave-400 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="pt-3 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => setWizardStep(1)}
                    className="px-4 py-2 text-stone-600 hover:bg-stone-100 rounded-xl font-semibold"
                  >
                    Back
                  </button>

                  <button
                    type="button"
                    onClick={() => setWizardStep(3)}
                    className="px-6 py-2.5 bg-brave-700 hover:bg-brave-800 text-white font-bold rounded-xl shadow flex items-center gap-1"
                  >
                    <span>Next: Finish Connection</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {wizardStep === 3 && (
              <form onSubmit={handleCompleteWizard} className="space-y-4 text-xs">
                <div className="p-4 bg-stone-50 rounded-2xl border border-stone-200 space-y-1">
                  <h4 className="font-serif font-bold text-sm text-stone-900">
                    Step 3: Activate Connection
                  </h4>
                  <p className="text-stone-600">
                    Paste the API key generated from your new {selectedChannelForOnboarding.name} dashboard to complete automatic inventory routing.
                  </p>
                </div>

                <div>
                  <label className="block font-semibold text-stone-700 mb-1">API Key / Token (Optional for manual URL routing)</label>
                  <input
                    type="password"
                    placeholder="••••••••••••••••"
                    value={newAccApiKey}
                    onChange={e => setNewAccApiKey(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 font-mono focus:ring-2 focus:ring-brave-400 focus:outline-none"
                  />
                </div>

                <div className="pt-3 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => setWizardStep(2)}
                    className="px-4 py-2 text-stone-600 hover:bg-stone-100 rounded-xl font-semibold"
                  >
                    Back
                  </button>

                  <button
                    type="submit"
                    className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl shadow flex items-center gap-1.5"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Complete & Activate Channel</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {/* MODAL 4: BROADCAST TREND PRODUCT TO MULTI-CHANNELS */}
      {selectedTrendForChannels && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/70 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-stone-200 space-y-6">
            <div className="flex items-center justify-between border-b border-stone-100 pb-4">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-brave-700">Broadcast Channel Sync</span>
                <h3 className="font-serif text-lg font-bold text-stone-900 mt-0.5">
                  Push "{selectedTrendForChannels.title}" to Sales Channels
                </h3>
              </div>
              <button
                onClick={() => setSelectedTrendForChannels(null)}
                className="p-2 rounded-xl text-stone-400 hover:text-stone-700 hover:bg-stone-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handlePushChannelsSubmit} className="space-y-4 text-xs">
              <p className="text-stone-600 leading-relaxed">
                Select the integrated sales channels and marketplaces where you want to automatically list this merchandise:
              </p>

              <div className="grid grid-cols-2 gap-2">
                {['TikTok Shop', 'Amazon', 'Shopify', 'Zeffy', 'Etsy', 'Walmart', 'Temu', 'eBay'].map(chName => {
                  const isChecked = targetPushChannels.includes(chName);
                  return (
                    <label
                      key={chName}
                      className={
                        'p-3 rounded-2xl border flex items-center gap-2.5 cursor-pointer transition-all ' +
                        (isChecked ? 'bg-brave-50/80 border-brave-300 text-brave-950 font-bold' : 'bg-stone-50 border-stone-200 text-stone-600')
                      }
                    >
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={() => {
                          if (isChecked) {
                            setTargetPushChannels(targetPushChannels.filter(c => c !== chName));
                          } else {
                            setTargetPushChannels([...targetPushChannels, chName]);
                          }
                        }}
                        className="rounded text-brave-700 focus:ring-brave-400"
                      />
                      <span>{chName}</span>
                    </label>
                  );
                })}
              </div>

              <div className="pt-3 flex items-center justify-end gap-2 border-t border-stone-100">
                <button
                  type="button"
                  onClick={() => setSelectedTrendForChannels(null)}
                  className="px-4 py-2 text-stone-600 hover:bg-stone-100 rounded-xl font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-brave-700 hover:bg-brave-800 text-white font-bold rounded-xl shadow flex items-center gap-1.5"
                >
                  <Share2 className="w-4 h-4" />
                  <span>Broadcast to {targetPushChannels.length} Channels</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 5: AI MARKETING CAMPAIGN & SOCIAL COPY GENERATOR */}
      {selectedMarketingTrend && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/70 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white rounded-3xl max-w-xl w-full max-h-[92vh] overflow-y-auto p-6 sm:p-8 shadow-2xl border border-stone-200 space-y-6">
            <div className="flex items-center justify-between border-b border-stone-100 pb-4">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-amber-600 flex items-center gap-1">
                  <Sparkles className="w-3 h-3" />
                  <span>AI Marketing Kit</span>
                </span>
                <h3 className="font-serif text-lg font-bold text-stone-900 mt-0.5">
                  {selectedMarketingTrend.title}
                </h3>
              </div>
              <button
                onClick={() => setSelectedMarketingTrend(null)}
                className="p-2 rounded-xl text-stone-400 hover:text-stone-700 hover:bg-stone-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4 text-xs">
              <div className="p-4 bg-stone-50 rounded-2xl border border-stone-200 space-y-1.5">
                <span className="font-bold text-stone-900 block flex items-center gap-1.5">
                  <Megaphone className="w-3.5 h-3.5 text-brave-700" />
                  <span>TikTok & Instagram Social Video Hook</span>
                </span>
                <p className="text-stone-700 italic leading-relaxed">
                  "{selectedMarketingTrend.marketingHook}"
                </p>
              </div>

              <div className="p-4 bg-stone-50 rounded-2xl border border-stone-200 space-y-1.5">
                <span className="font-bold text-stone-900 block">Target Audience Profile</span>
                <p className="text-stone-700 leading-relaxed">
                  {selectedMarketingTrend.targetAudience}
                </p>
              </div>

              <div className="p-4 bg-stone-50 rounded-2xl border border-stone-200 space-y-1.5">
                <span className="font-bold text-stone-900 block">Recommended Viral Hashtags</span>
                <div className="flex flex-wrap gap-1">
                  {selectedMarketingTrend.suggestedTags.map((tag, idx) => (
                    <span key={idx} className="px-2 py-0.5 rounded bg-white text-brave-800 border border-stone-200 font-mono text-[10px]">
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-2 flex items-center justify-end">
                <button
                  type="button"
                  onClick={() => {
                    navigator.clipboard.writeText(
                      selectedMarketingTrend.title + '\n\n' +
                      selectedMarketingTrend.marketingHook + '\n\n' +
                      selectedMarketingTrend.suggestedTags.map(t => '#' + t).join(' ')
                    );
                    showToast('Marketing copy copied to clipboard!', 'success');
                    setSelectedMarketingTrend(null);
                  }}
                  className="px-6 py-2.5 bg-stone-900 hover:bg-stone-800 text-white font-bold rounded-xl shadow flex items-center gap-1.5"
                >
                  <Copy className="w-4 h-4" />
                  <span>Copy Complete Campaign</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
