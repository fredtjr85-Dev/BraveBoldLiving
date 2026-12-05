export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  coverImage: string;
  category: string;
  tags: string[];
  author: {
    name: string;
    role: string;
    avatar: string;
  };
  publishedAt: string;
  readTime: string;
  featured?: boolean;
  views: number;
  commentsCount: number;
}

export interface Comment {
  id: string;
  postId: string;
  author: string;
  email?: string;
  content: string;
  createdAt: string;
  approved: boolean;
}

export interface AutoimmuneCondition {
  id: string;
  name: string;
  acronym?: string;
  summary: string;
  symptoms: string[];
  keyFacts: string[];
  managementTips: string[];
  recommendedOrgs: {
    name: string;
    url: string;
    description: string;
  }[];
  heroImage: string;
}

export interface AssistanceResource {
  id: string;
  title: string;
  category: 'financial' | 'advocacy' | 'support_group' | 'clinical_trial' | 'nutrition' | 'medical' | 'newly_diagnosed' | 'pre_diagnosis' | 'family' | 'mental_health' | 'work_rights' | 'local_help';
  organization: string;
  description: string;
  url: string;
  coverageTypes: string[];
  phone?: string;
  address?: string;
  highlight?: boolean;
}

export interface FoundationProgram {
  id: string;
  name: string;
  tagline: string;
  description: string;
  iconName: string;
  features: string[];
  impactStat: string;
  image: string;
}

export interface BraveBoxRequest {
  id: string;
  recipientName: string;
  applicantName?: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  zip: string;
  condition: string;
  personalStory: string;
  favoriteColorOrComfortPreferences?: string;
  status: 'pending' | 'reviewing' | 'preparing' | 'shipped' | 'delivered';
  trackingNumber?: string;
  notes?: string;
  submittedAt: string;
}

export interface Donation {
  id: string;
  donorName: string;
  email: string;
  amount: number;
  frequency: 'one-time' | 'monthly';
  programDesignation: string;
  message?: string;
  anonymous?: boolean;
  createdAt: string;
  receiptNumber: string;
}

export interface CRMInquiry {
  id: string;
  name: string;
  email: string;
  phone?: string;
  address?: string;
  subject: string;
  category: 'general' | 'foundation' | 'event_planning' | 'coaching' | 'speaking' | 'volunteer' | 'partnership';
  message: string;
  status: 'new' | 'contacted' | 'in_progress' | 'closed';
  notes?: string[];
  createdAt: string;
}

export interface ServiceBooking {
  id: string;
  serviceId: string;
  serviceTitle: string;
  clientName: string;
  clientEmail: string;
  clientPhone: string;
  date: string;
  timeSlot: string;
  notes?: string;
  status: 'confirmed' | 'rescheduled' | 'completed' | 'cancelled';
  createdAt: string;
}

export interface ProductChannelLinks {
  tiktokShop?: string;
  tiktokShopUrl?: string;
  amazon?: string;
  amazonUrl?: string;
  shopify?: string;
  shopifyUrl?: string;
  shopifyBuyButtonId?: string;
  zeffy?: string;
  zeffyUrl?: string;
  etsy?: string;
  etsyUrl?: string;
  walmart?: string;
  walmartUrl?: string;
  ebay?: string;
  ebayUrl?: string;
  temu?: string;
  temuUrl?: string;
  printify?: string;
  printifyUrl?: string;
  printful?: string;
  printfulUrl?: string;
  gelato?: string;
  spring?: string;
  faire?: string;
  customCat?: string;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  price: number;
  originalPrice?: number;
  category: string;
  description: string;
  features: string[];
  images: string[];
  inStock: boolean;
  rating?: number;
  badge?: string;
  channelLinks?: ProductChannelLinks;
  podProvider?: 'printify' | 'printful' | 'gelato' | 'spring' | 'custom';
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface ServiceItem {
  id: string;
  title: string;
  subTitle: string;
  provider: string;
  duration: string;
  priceText: string;
  description: string;
  features: string[];
  category: string;
  image: string;
}

export interface EventItem {
  id: string;
  title: string;
  date: string;
  time: string;
  location: string;
  isVirtual: boolean;
  description: string;
  speaker: string;
  category: string;
  attendeesCount: number;
}

export interface NewsletterSubscriber {
  id: string;
  email: string;
  name?: string;
  subscribedAt: string;
  status: 'active' | 'unsubscribed';
  tags: string[];
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: string;
  suggestedActions?: { label: string; action: string }[];
}

export interface GuestPostSubmission {
  id: string;
  authorName: string;
  authorEmail: string;
  authorBio: string;
  authorAvatar?: string;
  title: string;
  category: string;
  tags: string[];
  readTime: string;
  excerpt: string;
  content: string;
  coverImage?: string;
  status: 'pending' | 'approved' | 'rejected' | 'revision_requested';
  submittedAt: string;
  adminNotes?: string;
}

export interface SocialMediaPost {
  id: string;
  platform: 'instagram' | 'youtube' | 'facebook' | 'tiktok';
  authorHandle: string;
  title?: string;
  content: string;
  mediaUrl: string;
  mediaType: 'image' | 'video' | 'reel';
  postUrl: string;
  publishedAt: string;
  likesCount?: number;
  commentsCount?: number;
  featured?: boolean;
}

export interface PaymentAndMarketplaceSettings {
  // Non-profit & Payments
  zeffyDonationUrl: string;
  zeffyMerchUrl: string;
  zeffyEnabled: boolean;
  stripeEnabled: boolean;
  paypalEnabled: boolean;
  
  // Direct E-commerce Stores
  shopifyStoreUrl: string;
  shopifyApiKey?: string;
  wooCommerceUrl?: string;
  
  // Multi-Marketplaces
  tiktokShopUrl: string;
  temuStoreUrl: string;
  amazonStoreUrl: string;
  walmartStoreUrl: string;
  ebayStoreUrl: string;
  etsyStoreUrl: string;
  
  // Print-on-Demand (POD) / Design-to-Order
  printifyStoreId?: string;
  printifyApiKey?: string;
  printfulStoreId?: string;
  printfulApiKey?: string;
  gelatoStoreUrl?: string;
  springStoreUrl?: string;
  redbubbleStoreUrl?: string;
}

export interface SiteContentSettings {
  announcementBarText: string;
  announcementBarLink: string;
  announcementBarEnabled: boolean;
  heroHeadline: string;
  heroSubheadline: string;
  founderQuote: string;
  contactPhone: string;
  contactEmail: string;
  socialInstagram: string;
  socialFacebook: string;
  socialYouTube: string;
  socialTikTok: string;
}

export interface AdminSecuritySettings {
  pin: string;
  recoveryEmail: string;
  securityQuestion: string;
  securityAnswer: string;
}

export interface MediaItem {
  id: string;
  name: string;
  url: string;
  category: string;
  type: 'image' | 'video' | 'audio';
  altText?: string;
  caption?: string;
  tags?: string[];
  updatedAt?: string;
}

export interface EmbedItem {
  id: string;
  title: string;
  embedType: 'youtube' | 'vimeo' | 'spotify' | 'podcast' | 'custom' | 'video_mp4';
  sourceUrl: string;
  embedCode: string;
  category: string;
  description?: string;
  aspectRatio?: '16:9' | '4:3' | '1:1' | 'podcast';
  updatedAt: string;
}

export type ChannelCategory =
  | 'marketplace'
  | 'pod_vendor'
  | 'ecommerce'
  | 'wholesale'
  | 'nonprofit_payment';

export type ChannelStatus =
  | 'connected'
  | 'disconnected'
  | 'syncing'
  | 'needs_auth'
  | 'error';

export interface ChannelSetupStep {
  step: number;
  title: string;
  instruction: string;
  linkText?: string;
  linkUrl?: string;
}

export interface ChannelIntegration {
  id: string;
  name: string;
  tagline: string;
  category: ChannelCategory;
  status: ChannelStatus;
  badgeColor: string;
  accountName?: string;
  storeUrl?: string;
  apiKey?: string;
  apiSecret?: string;
  merchantId?: string;
  webhookUrl?: string;
  autoSyncInventory: boolean;
  syncInterval: 'realtime' | 'hourly' | 'daily' | 'manual';
  lastSyncAt?: string;
  orderRoutingEnabled: boolean;
  signupUrl: string;
  docsUrl?: string;
  setupGuide: ChannelSetupStep[];
  featuresSupported: string[];
  stats?: {
    activeListings: number;
    monthlyOrders: number;
    totalRevenue: number;
  };
}

export type MissionTheme =
  | 'Faith & Devotion'
  | 'Chronic Illness & Flare-up Relief'
  | 'Warrior Apparel & Comfort'
  | 'Mindful Wellness & Nutrition'
  | 'Foundation Advocacy & Gifting';

export interface TrendingProductIdea {
  id: string;
  title: string;
  missionCategory: MissionTheme;
  suggestedCategory: string;
  description: string;
  whyItFitsMission: string;
  demandScore: number; // 1-100
  trendVelocity: 'Exploding' | 'Very High' | 'Rising Fast' | 'Evergreen Staple';
  estimatedRetailPrice: number;
  estimatedSupplierCost: number;
  marginPercent: number;
  recommendedVendor: string;
  suggestedMockupUrl: string;
  features: string[];
  targetAudience: string;
  suggestedTags: string[];
  salesChannels: string[];
  marketingHook: string;
  status: 'idea' | 'added_to_catalog' | 'pushed_to_channels';
  discoveredAt: string;
}

export interface AITrendSearchParams {
  query?: string;
  theme?: MissionTheme | 'All';
  minMargin?: number;
  vendor?: string;
}

export interface ChannelSyncResult {
  channelId: string;
  channelName: string;
  success: boolean;
  syncedItemsCount: number;
  timestamp: string;
  message: string;
}

