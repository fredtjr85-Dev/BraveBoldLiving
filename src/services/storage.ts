import {
  BlogPost,
  Comment,
  BraveBoxRequest,
  Donation,
  CRMInquiry,
  ServiceBooking,
  Product,
  NewsletterSubscriber,
  AssistanceResource,
  CartItem,
  GuestPostSubmission,
  SocialMediaPost,
  PaymentAndMarketplaceSettings,
  SiteContentSettings,
  AdminSecuritySettings,
  EventItem,
  ServiceItem,
  MediaItem,
  EmbedItem,
  ChannelIntegration,
  TrendingProductIdea
} from '../types';
import { INITIAL_BLOG_POSTS } from '../data/blogs';
import { INITIAL_PRODUCTS } from '../data/products';
import { ASSISTANCE_RESOURCES } from '../data/foundation';
import { INITIAL_EVENTS } from '../data/events';
import { INITIAL_SERVICES } from '../data/services';
import { INITIAL_CHANNEL_INTEGRATIONS } from '../data/channelIntegrations';
import { INITIAL_TRENDING_PRODUCTS } from '../data/trendingProducts';

const STORAGE_KEYS = {
  BLOGS: 'bbl_blogs_v2',
  GUEST_POSTS: 'bbl_guest_posts_v2',
  COMMENTS: 'bbl_comments_v2',
  BRAVE_BOXES: 'bbl_brave_boxes_v2',
  DONATIONS: 'bbl_donations_v2',
  CRM_INQUIRIES: 'bbl_crm_inquiries_v2',
  BOOKINGS: 'bbl_bookings_v2',
  PRODUCTS: 'bbl_products_v2',
  EVENTS: 'bbl_events_v2',
  SERVICES: 'bbl_services_v2',
  SUBSCRIBERS: 'bbl_subscribers_v2',
  RESOURCES: 'bbl_resources_v2',
  CART: 'bbl_cart_v2',
  SOCIAL_POSTS: 'bbl_social_posts_v2',
  PAYMENT_MARKETPLACE: 'bbl_payment_marketplace_v2',
  SITE_SETTINGS: 'bbl_site_settings_v2',
  ADMIN_SECURITY: 'bbl_admin_security_v2',
  MEDIA_ITEMS: 'bbl_media_items_v2',
  EMBED_ITEMS: 'bbl_embed_items_v2',
  CHANNELS: 'bbl_channels_v2',
  TRENDING_PRODUCTS: 'bbl_trending_products_v2',
  AI_API_KEY: 'bbl_gemini_api_key_v2'
};

// Seed default sample data for CRM, Guest Bloggers, Social Feeds & Foundation
const INITIAL_GUEST_POSTS: GuestPostSubmission[] = [
  {
    id: 'guest-1',
    authorName: 'Destiny Campbell',
    authorEmail: 'destiny.campbell@faithwarrior.org',
    authorBio: 'Crohn’s survivor, worship leader, and author of “Grace in the Valley”. Passionate about gut health and spiritual wholeness.',
    authorAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
    title: 'Finding Joy in the Hospital Room: 5 Praises When In Pain',
    category: 'Spiritual Health',
    tags: ['Faith', 'HospitalStays', 'ChronicJoy'],
    readTime: '4 min read',
    excerpt: 'When the monitors beep and your body aches, how do you hold onto peace? Here are 5 practical ways God met me in room 412.',
    content: `## In the Quiet Hours of the Night

When you are admitted to the hospital with a flare-up, the world outside keeps moving at 100 miles per hour, but your world suddenly screeches to an abrupt halt. The fluorescent lights, the IV alarms, and the frequent vitals checks can easily tempt anyone toward deep despair.

### 1. Surrender the Illusion of Control
The moment you put on that hospital gown, your itinerary is no longer your own. You surrender to doctors, nurses, and lab results. But more importantly, it is an invitation to surrender into the hands of a sovereign Father who never slumbers.

### 2. Turn the Room Into an Altar
I began playing quiet worship instrumental music on my phone. The nurses commented on how peaceful my room felt compared to the rest of the floor. Your hospital bed can become holy ground where God's presence is tangibly felt.

### 3. Practice Micro-Gratitude
Can you sip broth today without nausea? Praise Him. Did a warm blanket just get placed over your cold feet? Praise Him.

> *"The Lord is near to the brokenhearted and saves the crushed in spirit."* — Psalm 34:18

Never forget: your sickness is not your identity. You are chosen, loved, and deeply held.`,
    coverImage: 'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&w=800&q=80',
    status: 'pending',
    submittedAt: '2026-02-16T14:20:00Z',
    adminNotes: 'Beautiful testimony! Reviewing for feature on public blog.'
  },
  {
    id: 'guest-2',
    authorName: 'Marcus Bennett',
    authorEmail: 'marcus.b@menshealth.com',
    authorBio: 'Ulcerative Colitis advocate and father of three.',
    authorAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
    title: 'Parenting Through Chronic Fatigue: How We Kept Our Family Anchor Strong',
    category: 'Motherhood & Family',
    tags: ['Parenting', 'Autoimmune', 'FamilyFirst'],
    readTime: '6 min read',
    excerpt: 'How to explain invisible illness to young children with honesty, love, and zero guilt.',
    content: 'Parenting is demanding enough, but parenting when your body feels like lead requires an extra dose of daily grace and open family communication...',
    coverImage: 'https://images.unsplash.com/photo-1491438590914-bc09fcaaf77a?auto=format&fit=crop&w=800&q=80',
    status: 'approved',
    submittedAt: '2026-02-10T09:15:00Z',
    adminNotes: 'Approved and published!'
  }
];

const INITIAL_SOCIAL_POSTS: SocialMediaPost[] = [
  {
    id: 'soc-1',
    platform: 'instagram',
    authorHandle: '@braveboldliving',
    title: 'Morning Prayer & Butterfly Moment 🦋',
    content: '“God doesn’t waste one single tear shed in the waiting room.” Tap the link in bio to request a free Brave Box™ care package for a warrior in need! 🤍✨',
    mediaUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=600&q=80',
    mediaType: 'image',
    postUrl: 'https://instagram.com',
    publishedAt: '2026-02-15T15:00:00Z',
    likesCount: 342,
    commentsCount: 28,
    featured: true
  },
  {
    id: 'soc-2',
    platform: 'youtube',
    authorHandle: 'Brave Bold Living Channel',
    title: 'How I Built Faith Over Flare™ — Chrislene Terilus Keynote',
    content: 'Full speech from the 2026 Autoimmune Resilience Summit. Learn how faith reshaped my diagnosis into a nationwide foundation mission.',
    mediaUrl: 'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&w=600&q=80',
    mediaType: 'video',
    postUrl: 'https://youtube.com',
    publishedAt: '2026-02-12T18:30:00Z',
    likesCount: 1250,
    commentsCount: 94,
    featured: true
  },
  {
    id: 'soc-3',
    platform: 'tiktok',
    authorHandle: '@braveboldliving',
    title: 'Packing 100 Brave Boxes™ for Hospitalized Warriors 📦💛',
    content: 'Come pack custom comfort boxes with us! Blanket, soft socks, faith journal, and herbal tea. Who needs one in your life? Drop a comment!',
    mediaUrl: 'https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?auto=format&fit=crop&w=600&q=80',
    mediaType: 'reel',
    postUrl: 'https://tiktok.com',
    publishedAt: '2026-02-14T20:10:00Z',
    likesCount: 4820,
    commentsCount: 310,
    featured: true
  },
  {
    id: 'soc-4',
    platform: 'facebook',
    authorHandle: 'Brave Bold Foundation',
    title: 'Autoimmune Copay Assistance Alert 📣',
    content: 'Did you know over $40M in patient co-pay grant assistance was just replenished for Crohn’s and HS patients? Read our full guide on the website!',
    mediaUrl: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=600&q=80',
    mediaType: 'image',
    postUrl: 'https://facebook.com',
    publishedAt: '2026-02-09T11:45:00Z',
    likesCount: 189,
    commentsCount: 19,
    featured: false
  }
];

const INITIAL_PAYMENT_AND_MARKETPLACE: PaymentAndMarketplaceSettings = {
  zeffyDonationUrl: 'https://www.zeffy.com/donation-form/brave-bold-foundation',
  zeffyMerchUrl: 'https://www.zeffy.com/ticketing/brave-bold-merch-store',
  zeffyEnabled: true,
  stripeEnabled: true,
  paypalEnabled: true,
  shopifyStoreUrl: 'https://braveboldliving.myshopify.com',
  wooCommerceUrl: '',
  tiktokShopUrl: 'https://www.tiktok.com/@braveboldliving/shop',
  temuStoreUrl: 'https://www.temu.com/braveboldliving',
  amazonStoreUrl: 'https://www.amazon.com/shop/braveboldliving',
  walmartStoreUrl: 'https://www.walmart.com/seller/braveboldliving',
  ebayStoreUrl: 'https://www.ebay.com/usr/braveboldliving',
  etsyStoreUrl: 'https://www.etsy.com/shop/BraveBoldLiving',
  printifyStoreId: 'PR-89241',
  printfulStoreId: 'PF-44102'
};

const INITIAL_SITE_CONTENT: SiteContentSettings = {
  announcementBarText: '🦋 Free Brave Boxes™ Care Packages Available for Autoimmune Warriors & Hospital Patients',
  announcementBarLink: '/foundation',
  announcementBarEnabled: true,
  heroHeadline: 'Where Faith Meets Fearlessness',
  heroSubheadline: 'A faith-filled sanctuary for those navigating chronic illness, autoimmune diagnoses, motherhood, and purposeful living.',
  founderQuote: 'Even when my body feels weak, my spirit will always declare God’s faithfulness.',
  contactPhone: '646-319-8847',
  contactEmail: 'braveboldliving@gmail.com',
  socialInstagram: 'https://instagram.com/braveboldliving',
  socialFacebook: 'https://facebook.com/braveboldliving',
  socialYouTube: 'https://youtube.com/@braveboldliving',
  socialTikTok: 'https://tiktok.com/@braveboldliving'
};

const INITIAL_ADMIN_SECURITY: AdminSecuritySettings = {
  pin: '1234',
  recoveryEmail: 'braveboldliving@gmail.com',
  securityQuestion: 'What is the founding mission motto of Brave Bold Living?',
  securityAnswer: 'Faith Over Flare'
};

const INITIAL_COMMENTS: Comment[] = [
  {
    id: 'comm-1',
    postId: 'post-1',
    author: 'Sarah Jenkins',
    email: 'sarah.j@example.com',
    content: 'Chrislene, this touched my soul so deeply today. As someone diagnosed with Crohn’s 3 years ago, hearing that limitation is an adjustment rather than a failure brought tears of relief to my eyes. Thank you for this ministry!',
    createdAt: '2026-01-23T14:32:00Z',
    approved: true
  },
  {
    id: 'comm-2',
    postId: 'post-1',
    author: 'Elena Rodriguez',
    email: 'elena.r@example.com',
    content: '“You are learning a kind of bravery that doesn’t shout—but endures.” Writing this on my bathroom mirror today. Bless you!',
    createdAt: '2026-01-24T09:15:00Z',
    approved: true
  },
  {
    id: 'comm-3',
    postId: 'post-2',
    author: 'David Marshall',
    email: 'david.m@example.com',
    content: 'Surrender before expansion. Powerful truth. Thank you for setting this standard for Christian entrepreneurs.',
    createdAt: '2026-01-08T18:40:00Z',
    approved: true
  }
];

const INITIAL_BRAVE_BOXES: BraveBoxRequest[] = [
  {
    id: 'box-101',
    recipientName: 'Maya Thompson',
    applicantName: 'Rachel Thompson (Sister)',
    email: 'rachel.t@example.com',
    phone: '212-555-0199',
    address: '142 W 81st St, Apt 4B',
    city: 'New York',
    state: 'NY',
    zip: '10024',
    condition: 'Crohn’s Disease & Hidradenitis Suppurativa',
    personalStory: 'Maya has been in and out of the hospital 3 times this month recovering from bowel resection surgery and dealing with painful HS flare-ups. She is feeling really discouraged and could use a reminder that God hasn’t forgotten her.',
    favoriteColorOrComfortPreferences: 'Loves soft lavender and herbal chamomile teas',
    status: 'preparing',
    trackingNumber: 'BB-98421-US',
    notes: 'Include extra plush blanket and Faith Over Flare devotional.',
    submittedAt: '2026-02-10T11:20:00Z'
  },
  {
    id: 'box-102',
    recipientName: 'Keisha Washington',
    email: 'keisha.w@example.com',
    phone: '404-555-0143',
    address: '884 Peachtree Rd NE',
    city: 'Atlanta',
    state: 'GA',
    zip: '30309',
    condition: 'Systemic Lupus Erythematosus & Joint Pain',
    personalStory: 'I am a single mother of two young girls battling a major flare that has affected my kidneys and joints. I am struggling to stay positive while trying to provide.',
    favoriteColorOrComfortPreferences: 'Terracotta and journaling pens',
    status: 'delivered',
    trackingNumber: '1Z9999999999999999',
    notes: 'Delivered with handwritten card from Chrislene.',
    submittedAt: '2026-01-15T16:05:00Z'
  }
];

const INITIAL_DONATIONS: Donation[] = [
  {
    id: 'don-01',
    donorName: 'Anonymous Champion',
    email: 'supporter@community.org',
    amount: 250,
    frequency: 'one-time',
    programDesignation: 'Brave Boxes™ Hospital Distribution Fund',
    message: 'Honoring all warriors fighting invisible battles in silence. Keep shining!',
    anonymous: true,
    createdAt: '2026-02-12T10:14:00Z',
    receiptNumber: 'BBL-REC-2026-089'
  },
  {
    id: 'don-02',
    donorName: 'Marcus & Linda Vance',
    email: 'linda.vance@example.com',
    amount: 100,
    frequency: 'monthly',
    programDesignation: 'Faith Over Flare™ Support Circles',
    message: 'So grateful for Chrislene’s heart and this ministry.',
    anonymous: false,
    createdAt: '2026-02-01T08:30:00Z',
    receiptNumber: 'BBL-REC-2026-074'
  },
  {
    id: 'don-03',
    donorName: 'Grace Community Church Outreach',
    email: 'missions@gracechurch.org',
    amount: 500,
    frequency: 'one-time',
    programDesignation: 'General Foundation Impact',
    message: 'Partnering with Brave Bold Living to assist families battling chronic illnesses.',
    anonymous: false,
    createdAt: '2026-01-20T15:20:00Z',
    receiptNumber: 'BBL-REC-2026-052'
  }
];

const INITIAL_INQUIRIES: CRMInquiry[] = [
  {
    id: 'inq-1',
    name: 'Brianna Cole',
    email: 'brianna.c@techsummit.org',
    phone: '312-555-8912',
    subject: 'Keynote Speaker Inquiry: Women in Leadership & Resilience',
    category: 'speaking',
    message: 'Hi Chrislene! We would love to invite you to be a keynote speaker at our annual Women’s Empowerment & Faith Leadership Summit this November in Chicago.',
    status: 'in_progress',
    notes: ['Initial email sent with speaker fee schedule.', 'Awaiting date confirmation.'],
    createdAt: '2026-02-14T09:45:00Z'
  },
  {
    id: 'inq-2',
    name: 'Tanya Beauchamp',
    email: 'tanya@modernhospitality.com',
    phone: '646-555-2311',
    subject: 'Event Planning Consultation for 200-Guest Charity Gala',
    category: 'event_planning',
    message: 'Looking for full-service event design and vendor coordination for our December hospital gala with Terilco Events & Design.',
    status: 'new',
    notes: [],
    createdAt: '2026-02-15T18:12:00Z'
  },
  {
    id: 'inq-3',
    name: 'Pastor Anthony Davis',
    email: 'pastordavis@hopefellowship.org',
    subject: 'Church Partnership for Autoimmune Care Packages',
    category: 'partnership',
    message: 'Our women’s ministry would love to sponsor and pack 50 Brave Boxes for local hospital patients. Let’s connect!',
    status: 'contacted',
    notes: ['Sent partnership kit and packing guidelines.'],
    createdAt: '2026-02-11T13:30:00Z'
  }
];

const INITIAL_BOOKINGS: ServiceBooking[] = [
  {
    id: 'bk-1',
    serviceId: 'event-planning',
    serviceTitle: 'Event Planning & Coordinating (30 Min Consultation)',
    clientName: 'Danielle Moreau',
    clientEmail: 'danielle.m@luxurybrands.com',
    clientPhone: '917-555-9012',
    date: '2026-03-05',
    timeSlot: '2:00 PM EST',
    notes: 'Discussing spring branding retreat for 40 executives.',
    status: 'confirmed',
    createdAt: '2026-02-13T10:00:00Z'
  },
  {
    id: 'bk-2',
    serviceId: 'etiquette-coaching',
    serviceTitle: 'Modern Etiquette Coaching (1-on-1 Poise Session)',
    clientName: 'Chloe Williams',
    clientEmail: 'chloe.w@example.com',
    clientPhone: '347-555-4421',
    date: '2026-03-08',
    timeSlot: '11:00 AM EST',
    notes: 'Preparing for board of directors dinner and public presentation.',
    status: 'confirmed',
    createdAt: '2026-02-14T14:30:00Z'
  }
];

const INITIAL_SUBSCRIBERS: NewsletterSubscriber[] = [
  { id: 'sub-1', email: 'clara.mason@example.com', name: 'Clara Mason', subscribedAt: '2026-01-10T12:00:00Z', status: 'active', tags: ['Faith', 'Devotionals'] },
  { id: 'sub-2', email: 'jordan.lee@example.com', name: 'Jordan Lee', subscribedAt: '2026-01-18T15:30:00Z', status: 'active', tags: ['Autoimmune', 'CrohnsWarrior'] },
  { id: 'sub-3', email: 'amara.b@example.com', name: 'Amara Banks', subscribedAt: '2026-02-02T08:15:00Z', status: 'active', tags: ['Events', 'Etiquette'] },
  { id: 'sub-4', email: 'patricia.smith@example.com', name: 'Patricia Smith', subscribedAt: '2026-02-14T11:45:00Z', status: 'active', tags: ['Donor', 'BraveBoxes'] }
];

export const StorageService = {
  // Generic Helpers
  get<T>(key: string, fallback: T): T {
    try {
      const data = localStorage.getItem(key);
      return data ? JSON.parse(data) : fallback;
    } catch {
      return fallback;
    }
  },

  set<T>(key: string, value: T): void {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      console.error(`Error saving to localStorage key: ${key}`, e);
    }
  },

  // Blog Posts
  getBlogPosts(): BlogPost[] {
    return this.get<BlogPost[]>(STORAGE_KEYS.BLOGS, INITIAL_BLOG_POSTS);
  },
  saveBlogPosts(posts: BlogPost[]): void {
    this.set(STORAGE_KEYS.BLOGS, posts);
  },

  // Guest Post Submissions
  getGuestPosts(): GuestPostSubmission[] {
    return this.get<GuestPostSubmission[]>(STORAGE_KEYS.GUEST_POSTS, INITIAL_GUEST_POSTS);
  },
  saveGuestPosts(posts: GuestPostSubmission[]): void {
    this.set(STORAGE_KEYS.GUEST_POSTS, posts);
  },

  // Comments
  getComments(): Comment[] {
    return this.get<Comment[]>(STORAGE_KEYS.COMMENTS, INITIAL_COMMENTS);
  },
  saveComments(comments: Comment[]): void {
    this.set(STORAGE_KEYS.COMMENTS, comments);
  },

  // Brave Boxes
  getBraveBoxes(): BraveBoxRequest[] {
    return this.get<BraveBoxRequest[]>(STORAGE_KEYS.BRAVE_BOXES, INITIAL_BRAVE_BOXES);
  },
  saveBraveBoxes(boxes: BraveBoxRequest[]): void {
    this.set(STORAGE_KEYS.BRAVE_BOXES, boxes);
  },

  // Donations
  getDonations(): Donation[] {
    return this.get<Donation[]>(STORAGE_KEYS.DONATIONS, INITIAL_DONATIONS);
  },
  saveDonations(donations: Donation[]): void {
    this.set(STORAGE_KEYS.DONATIONS, donations);
  },

  // CRM Inquiries
  getInquiries(): CRMInquiry[] {
    return this.get<CRMInquiry[]>(STORAGE_KEYS.CRM_INQUIRIES, INITIAL_INQUIRIES);
  },
  saveInquiries(inquiries: CRMInquiry[]): void {
    this.set(STORAGE_KEYS.CRM_INQUIRIES, inquiries);
  },

  // Bookings
  getBookings(): ServiceBooking[] {
    return this.get<ServiceBooking[]>(STORAGE_KEYS.BOOKINGS, INITIAL_BOOKINGS);
  },
  saveBookings(bookings: ServiceBooking[]): void {
    this.set(STORAGE_KEYS.BOOKINGS, bookings);
  },

  // Products
  getProducts(): Product[] {
    return this.get<Product[]>(STORAGE_KEYS.PRODUCTS, INITIAL_PRODUCTS);
  },
  saveProducts(products: Product[]): void {
    this.set(STORAGE_KEYS.PRODUCTS, products);
  },

  // Events
  getEvents(): EventItem[] {
    return this.get<EventItem[]>(STORAGE_KEYS.EVENTS, INITIAL_EVENTS);
  },
  saveEvents(events: EventItem[]): void {
    this.set(STORAGE_KEYS.EVENTS, events);
  },

  // Services
  getServices(): ServiceItem[] {
    return this.get<ServiceItem[]>(STORAGE_KEYS.SERVICES, INITIAL_SERVICES);
  },
  saveServices(services: ServiceItem[]): void {
    this.set(STORAGE_KEYS.SERVICES, services);
  },

  // Social Stream Posts
  getSocialPosts(): SocialMediaPost[] {
    return this.get<SocialMediaPost[]>(STORAGE_KEYS.SOCIAL_POSTS, INITIAL_SOCIAL_POSTS);
  },
  saveSocialPosts(posts: SocialMediaPost[]): void {
    this.set(STORAGE_KEYS.SOCIAL_POSTS, posts);
  },

  // Payment & Multi-Marketplace Settings
  getPaymentAndMarketplace(): PaymentAndMarketplaceSettings {
    return this.get<PaymentAndMarketplaceSettings>(STORAGE_KEYS.PAYMENT_MARKETPLACE, INITIAL_PAYMENT_AND_MARKETPLACE);
  },
  savePaymentAndMarketplace(settings: PaymentAndMarketplaceSettings): void {
    this.set(STORAGE_KEYS.PAYMENT_MARKETPLACE, settings);
  },

  // Site Content Settings
  getSiteSettings(): SiteContentSettings {
    return this.get<SiteContentSettings>(STORAGE_KEYS.SITE_SETTINGS, INITIAL_SITE_CONTENT);
  },
  saveSiteSettings(settings: SiteContentSettings): void {
    this.set(STORAGE_KEYS.SITE_SETTINGS, settings);
  },

  // Admin Security (PIN & Recovery)
  getAdminSecurity(): AdminSecuritySettings {
    return this.get<AdminSecuritySettings>(STORAGE_KEYS.ADMIN_SECURITY, INITIAL_ADMIN_SECURITY);
  },
  saveAdminSecurity(sec: AdminSecuritySettings): void {
    this.set(STORAGE_KEYS.ADMIN_SECURITY, sec);
  },

  // Subscribers
  getSubscribers(): NewsletterSubscriber[] {
    return this.get<NewsletterSubscriber[]>(STORAGE_KEYS.SUBSCRIBERS, INITIAL_SUBSCRIBERS);
  },
  saveSubscribers(subs: NewsletterSubscriber[]): void {
    this.set(STORAGE_KEYS.SUBSCRIBERS, subs);
  },

  // Foundation Assistance Resources
  getResources(): AssistanceResource[] {
    return this.get<AssistanceResource[]>(STORAGE_KEYS.RESOURCES, ASSISTANCE_RESOURCES);
  },
  saveResources(resources: AssistanceResource[]): void {
    this.set(STORAGE_KEYS.RESOURCES, resources);
  },

  // Cart
  getCart(): CartItem[] {
    return this.get<CartItem[]>(STORAGE_KEYS.CART, []);
  },
  saveCart(cart: CartItem[]): void {
    this.set(STORAGE_KEYS.CART, cart);
  },

  // Media Library Assets
  getMediaItems(): MediaItem[] {
    return this.get<MediaItem[]>(STORAGE_KEYS.MEDIA_ITEMS, INITIAL_MEDIA_ITEMS);
  },
  saveMediaItems(items: MediaItem[]): void {
    this.set(STORAGE_KEYS.MEDIA_ITEMS, items);
  },

  // Interactive Embeds
  getEmbedItems(): EmbedItem[] {
    return this.get<EmbedItem[]>(STORAGE_KEYS.EMBED_ITEMS, INITIAL_EMBED_ITEMS);
  },
  saveEmbedItems(embeds: EmbedItem[]): void {
    this.set(STORAGE_KEYS.EMBED_ITEMS, embeds);
  },

  // Sales Channels & Multi-Marketplace Vendors
  getChannelIntegrations(): ChannelIntegration[] {
    return this.get<ChannelIntegration[]>(STORAGE_KEYS.CHANNELS, INITIAL_CHANNEL_INTEGRATIONS);
  },
  saveChannelIntegrations(channels: ChannelIntegration[]): void {
    this.set(STORAGE_KEYS.CHANNELS, channels);
  },

  // AI Trending Product Discoveries
  getTrendingProducts(): TrendingProductIdea[] {
    return this.get<TrendingProductIdea[]>(STORAGE_KEYS.TRENDING_PRODUCTS, INITIAL_TRENDING_PRODUCTS);
  },
  saveTrendingProducts(trends: TrendingProductIdea[]): void {
    this.set(STORAGE_KEYS.TRENDING_PRODUCTS, trends);
  },

  // Gemini API Key
  getApiKey(): string {
    return localStorage.getItem(STORAGE_KEYS.AI_API_KEY) || '';
  },
  setApiKey(key: string): void {
    localStorage.setItem(STORAGE_KEYS.AI_API_KEY, key);
  }
};

const INITIAL_MEDIA_ITEMS: MediaItem[] = [
  {
    id: 'm-logo',
    name: 'Brave Bold Living Official Emblem & Badge Logo',
    url: '/logo.png',
    category: 'Brand',
    type: 'image',
    altText: 'Brave Bold Living Official Butterfly Logo in Teal & Gold',
    caption: 'Official brand emblem for Brave Bold Living & Foundation',
    tags: ['Logo', 'Brand', 'Emblem', 'Butterfly', 'BBL'],
    updatedAt: new Date().toISOString()
  },
  {
    id: 'm-chrislene-1',
    name: 'Chrislene Terilus Executive Portrait (Teal Backdrop)',
    url: '/chrislene-portrait.jpg',
    category: 'Portraits',
    type: 'image',
    altText: 'Chrislene Terilus, Founder & President of Brave Bold Living',
    caption: 'Official founder portrait for media and keynote presentations',
    tags: ['Chrislene', 'Founder', 'Executive', 'Portrait'],
    updatedAt: new Date().toISOString()
  },
  {
    id: 'm-chrislene-speaking',
    name: 'Chrislene Terilus Keynote Speaking & Advocacy Stage',
    url: '/chrislene-speaking.jpg',
    category: 'Events',
    type: 'image',
    altText: 'Chrislene speaking at national wellness & faith symposium',
    caption: 'Live keynote empowering autoimmune champions and patients',
    tags: ['Speaking', 'Keynote', 'Advocacy', 'Gala'],
    updatedAt: new Date().toISOString()
  },
  {
    id: 'm-devotional-bible',
    name: 'Morning Devotional, Bible & Candle Serenity',
    url: 'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&w=800&q=80',
    category: 'Devotionals',
    type: 'image',
    altText: 'Open bible with warm candlelight for morning quiet time',
    caption: 'Faith & surrender devotional imagery',
    tags: ['Faith', 'Bible', 'Morning', 'Prayer'],
    updatedAt: new Date().toISOString()
  },
  {
    id: 'm-wellness-tea',
    name: 'Herbal Wellness & Anti-Inflammatory Comfort',
    url: 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=800&q=80',
    category: 'Wellness',
    type: 'image',
    altText: 'Warm herbal tea and soothing botanical ingredients',
    caption: 'Holistic nourishment and daily chronic symptom comfort',
    tags: ['Tea', 'Holistic', 'Anti-Inflammatory', 'Wellness'],
    updatedAt: new Date().toISOString()
  },
  {
    id: 'm-brave-box-pack',
    name: 'Brave Box™ Care Package Assembly Ceremony',
    url: 'https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?auto=format&fit=crop&w=800&q=80',
    category: 'Foundation',
    type: 'image',
    altText: 'Care package box packed with plush comforts, journals and cards',
    caption: 'Volunteer outreach day assembling patient gift boxes',
    tags: ['Foundation', 'BraveBoxes', 'CarePackages', 'Giving'],
    updatedAt: new Date().toISOString()
  },
  {
    id: 'm-services-event',
    name: 'Terilco Event Design Luxury Table Setting',
    url: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=800&q=80',
    category: 'Services',
    type: 'image',
    altText: 'Luxury table layout and floral concept for signature events',
    caption: 'Full-service event coordination by Chrislene Terilus',
    tags: ['Events', 'Terilco', 'Design', 'Weddings', 'Galas'],
    updatedAt: new Date().toISOString()
  }
];

const INITIAL_EMBED_ITEMS: EmbedItem[] = [
  {
    id: 'emb-1',
    title: 'When Healing Looks Like Surrender (Video Devotional)',
    embedType: 'youtube',
    sourceUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    embedCode: '<iframe class="w-full aspect-video rounded-2xl shadow" src="https://www.youtube.com/embed/dQw4w9WgXcQ" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>',
    category: 'Devotionals',
    description: 'An encouraging video sermon on trusting God in the waiting season.',
    aspectRatio: '16:9',
    updatedAt: new Date().toISOString()
  },
  {
    id: 'emb-2',
    title: 'Faith Over Flare™ Weekly Podcast (Episode #12)',
    embedType: 'spotify',
    sourceUrl: 'https://open.spotify.com/episode/7777777777',
    embedCode: '<iframe class="w-full h-40 rounded-2xl shadow" src="https://open.spotify.com/embed/episode/7777777777" frameborder="0" allowtransparency="true" allow="encrypted-media"></iframe>',
    category: 'Podcasts',
    description: 'Practical tips on managing chronic illness stress while building a career.',
    aspectRatio: 'podcast',
    updatedAt: new Date().toISOString()
  },
  {
    id: 'emb-3',
    title: 'Brave Box™ Unboxing & Warrior Testimonial',
    embedType: 'vimeo',
    sourceUrl: 'https://vimeo.com/76979871',
    embedCode: '<iframe class="w-full aspect-video rounded-2xl shadow" src="https://player.vimeo.com/video/76979871" frameborder="0" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen></iframe>',
    category: 'Foundation',
    description: 'Watch recipient Maya unbox her Brave Box during recovery.',
    aspectRatio: '16:9',
    updatedAt: new Date().toISOString()
  }
];

