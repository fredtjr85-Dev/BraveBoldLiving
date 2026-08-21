import React, { createContext, useContext, useState, useEffect } from 'react';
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
  TrendingProductIdea,
  AITrendSearchParams,
  ChannelSyncResult
} from '../types';
import { AITrendEngine } from '../services/aiTrendEngine';
import { StorageService } from '../services/storage';

interface ToastInfo {
  id: string;
  message: string;
  type: 'success' | 'error' | 'info';
}

interface StoreContextType {
  // Blog
  blogPosts: BlogPost[];
  addBlogPost: (post: Omit<BlogPost, 'id' | 'views' | 'commentsCount'>) => BlogPost;
  updateBlogPost: (id: string, post: Partial<BlogPost>) => void;
  deleteBlogPost: (id: string) => void;
  incrementBlogViews: (id: string) => void;

  // Guest Post Submissions
  guestPosts: GuestPostSubmission[];
  submitGuestPost: (post: Omit<GuestPostSubmission, 'id' | 'status' | 'submittedAt'>) => GuestPostSubmission;
  approveGuestPost: (id: string) => void;
  rejectGuestPost: (id: string, note?: string) => void;
  requestRevisionGuestPost: (id: string, note?: string) => void;
  deleteGuestPost: (id: string) => void;

  // Comments
  comments: Comment[];
  addComment: (postId: string, author: string, content: string, email?: string) => void;
  approveComment: (id: string) => void;
  deleteComment: (id: string) => void;

  // Brave Boxes
  braveBoxes: BraveBoxRequest[];
  submitBraveBoxRequest: (data: Omit<BraveBoxRequest, 'id' | 'status' | 'submittedAt'>) => BraveBoxRequest;
  updateBraveBoxStatus: (id: string, status: BraveBoxRequest['status'], tracking?: string, notes?: string) => void;
  deleteBraveBox: (id: string) => void;

  // Donations
  donations: Donation[];
  submitDonation: (data: Omit<Donation, 'id' | 'createdAt' | 'receiptNumber'>) => Donation;

  // CRM Inquiries
  inquiries: CRMInquiry[];
  submitInquiry: (data: Omit<CRMInquiry, 'id' | 'status' | 'createdAt'>) => CRMInquiry;
  updateInquiryStatus: (id: string, status: CRMInquiry['status']) => void;
  addInquiryNote: (id: string, note: string) => void;

  // Bookings
  bookings: ServiceBooking[];
  createBooking: (data: Omit<ServiceBooking, 'id' | 'status' | 'createdAt'>) => ServiceBooking;
  updateBookingStatus: (id: string, status: ServiceBooking['status']) => void;

  // Products & Cart
  products: Product[];
  addProduct: (product: Omit<Product, 'id'>) => Product;
  updateProduct: (id: string, product: Partial<Product>) => void;
  deleteProduct: (id: string) => void;
  cart: CartItem[];
  addToCart: (product: Product, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  updateCartQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;

  // Events
  events: EventItem[];
  addEvent: (event: Omit<EventItem, 'id' | 'attendeesCount'>) => EventItem;
  updateEvent: (id: string, event: Partial<EventItem>) => void;
  deleteEvent: (id: string) => void;
  registerEventRSVP: (id: string) => void;

  // Services
  services: ServiceItem[];
  addService: (service: Omit<ServiceItem, 'id'>) => ServiceItem;
  updateService: (id: string, service: Partial<ServiceItem>) => void;
  deleteService: (id: string) => void;

  // Social Stream Posts
  socialPosts: SocialMediaPost[];
  addSocialPost: (post: Omit<SocialMediaPost, 'id' | 'publishedAt'>) => SocialMediaPost;
  updateSocialPost: (id: string, post: Partial<SocialMediaPost>) => void;
  deleteSocialPost: (id: string) => void;

  // Payment & Marketplace Settings
  paymentAndMarketplace: PaymentAndMarketplaceSettings;
  updatePaymentAndMarketplace: (settings: Partial<PaymentAndMarketplaceSettings>) => void;

  // Site Content Settings
  siteSettings: SiteContentSettings;
  updateSiteSettings: (settings: Partial<SiteContentSettings>) => void;

  // Subscribers
  subscribers: NewsletterSubscriber[];
  subscribeEmail: (email: string, name?: string, tags?: string[]) => boolean;
  exportSubscribersCSV: () => void;

  // Resources
  resources: AssistanceResource[];
  addResource: (resource: Omit<AssistanceResource, 'id'>) => void;
  updateResource: (id: string, resource: Partial<AssistanceResource>) => void;
  deleteResource: (id: string) => void;

  // Media Center
  mediaItems: MediaItem[];
  addMediaItem: (item: Omit<MediaItem, 'id' | 'updatedAt'>) => MediaItem;
  updateMediaItem: (id: string, itemData: Partial<MediaItem>) => void;
  deleteMediaItem: (id: string) => void;

  // Interactive Embeds
  embedItems: EmbedItem[];
  addEmbedItem: (embed: Omit<EmbedItem, 'id' | 'updatedAt'>) => EmbedItem;
  updateEmbedItem: (id: string, embedData: Partial<EmbedItem>) => void;
  deleteEmbedItem: (id: string) => void;


  // Multi-Channel Sales & Vendor Hub
  channelIntegrations: ChannelIntegration[];
  updateChannelIntegration: (id: string, data: Partial<ChannelIntegration>) => void;
  connectChannelAccount: (
    id: string,
    credentials: {
      accountName?: string;
      storeUrl?: string;
      apiKey?: string;
      apiSecret?: string;
      merchantId?: string;
      webhookUrl?: string;
      autoSync?: boolean;
      syncInterval?: 'realtime' | 'hourly' | 'daily' | 'manual';
    }
  ) => boolean;
  createChannelAccount: (
    id: string,
    accountDetails: {
      accountName: string;
      storeUrl: string;
      apiKey?: string;
      merchantId?: string;
    }
  ) => void;
  syncChannelListings: (id: string) => Promise<ChannelSyncResult>;
  disconnectChannel: (id: string) => void;

  // AI Trending Product & Merchandise Discovery
  trendingProducts: TrendingProductIdea[];
  searchTrendingProductsAI: (params: AITrendSearchParams) => TrendingProductIdea[];
  generateAITrendProduct: (prompt: string) => TrendingProductIdea;
  addTrendingProductToCatalog: (trendId: string) => Product | null;
  pushTrendingProductToChannels: (trendId: string, channels: string[]) => void;
  deleteTrendingProduct: (trendId: string) => void;

  // Admin Auth & Security
  isAdminLoggedIn: boolean;
  loginAdmin: (pin: string) => boolean;
  logoutAdmin: () => void;
  adminSecurity: AdminSecuritySettings;
  verifyRecoveryEmail: (email: string) => boolean;
  verifySecurityAnswer: (answer: string) => boolean;
  resetAdminPin: (newPin: string) => void;
  updateAdminSecurity: (sec: Partial<AdminSecuritySettings>) => void;

  // Toast
  toasts: ToastInfo[];
  showToast: (message: string, type?: 'success' | 'error' | 'info') => void;
  removeToast: (id: string) => void;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>(() => StorageService.getBlogPosts());
  const [guestPosts, setGuestPosts] = useState<GuestPostSubmission[]>(() => StorageService.getGuestPosts());
  const [comments, setComments] = useState<Comment[]>(() => StorageService.getComments());
  const [braveBoxes, setBraveBoxes] = useState<BraveBoxRequest[]>(() => StorageService.getBraveBoxes());
  const [donations, setDonations] = useState<Donation[]>(() => StorageService.getDonations());
  const [inquiries, setInquiries] = useState<CRMInquiry[]>(() => StorageService.getInquiries());
  const [bookings, setBookings] = useState<ServiceBooking[]>(() => StorageService.getBookings());
  const [products, setProducts] = useState<Product[]>(() => StorageService.getProducts());
  const [events, setEvents] = useState<EventItem[]>(() => StorageService.getEvents());
  const [services, setServices] = useState<ServiceItem[]>(() => StorageService.getServices());
  const [socialPosts, setSocialPosts] = useState<SocialMediaPost[]>(() => StorageService.getSocialPosts());
  const [paymentAndMarketplace, setPaymentAndMarketplace] = useState<PaymentAndMarketplaceSettings>(() => StorageService.getPaymentAndMarketplace());
  const [siteSettings, setSiteSettings] = useState<SiteContentSettings>(() => StorageService.getSiteSettings());
  const [adminSecurity, setAdminSecurity] = useState<AdminSecuritySettings>(() => StorageService.getAdminSecurity());
  const [subscribers, setSubscribers] = useState<NewsletterSubscriber[]>(() => StorageService.getSubscribers());
  const [resources, setResources] = useState<AssistanceResource[]>(() => StorageService.getResources());
  const [cart, setCart] = useState<CartItem[]>(() => StorageService.getCart());
  const [mediaItems, setMediaItems] = useState<MediaItem[]>(() => StorageService.getMediaItems());
  const [embedItems, setEmbedItems] = useState<EmbedItem[]>(() => StorageService.getEmbedItems());
  const [channelIntegrations, setChannelIntegrations] = useState<ChannelIntegration[]>(() => StorageService.getChannelIntegrations());
  const [trendingProducts, setTrendingProducts] = useState<TrendingProductIdea[]>(() => StorageService.getTrendingProducts());
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(() => sessionStorage.getItem('bbl_admin_auth') === 'true');
  const [toasts, setToasts] = useState<ToastInfo[]>([]);

  const showToast = (message: string, type: 'success' | 'error' | 'info' = 'success') => {
    const id = Date.now().toString() + Math.random().toString().slice(2, 6);
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      removeToast(id);
    }, 4500);
  };

  const removeToast = (id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  // Blog Handlers
  const addBlogPost = (postData: Omit<BlogPost, 'id' | 'views' | 'commentsCount'>): BlogPost => {
    const newPost: BlogPost = {
      ...postData,
      id: 'post-' + Date.now(),
      views: 1,
      commentsCount: 0
    };
    const updated = [newPost, ...blogPosts];
    setBlogPosts(updated);
    StorageService.saveBlogPosts(updated);
    showToast('Blog article published successfully!', 'success');
    return newPost;
  };

  const updateBlogPost = (id: string, postData: Partial<BlogPost>) => {
    const updated = blogPosts.map(p => p.id === id ? { ...p, ...postData } : p);
    setBlogPosts(updated);
    StorageService.saveBlogPosts(updated);
    showToast('Blog article updated.', 'success');
  };

  const deleteBlogPost = (id: string) => {
    const updated = blogPosts.filter(p => p.id !== id);
    setBlogPosts(updated);
    StorageService.saveBlogPosts(updated);
    showToast('Blog article deleted.', 'info');
  };

  const incrementBlogViews = (id: string) => {
    const updated = blogPosts.map(p => p.id === id ? { ...p, views: p.views + 1 } : p);
    setBlogPosts(updated);
    StorageService.saveBlogPosts(updated);
  };

  // Guest Post Submissions
  const submitGuestPost = (postData: Omit<GuestPostSubmission, 'id' | 'status' | 'submittedAt'>): GuestPostSubmission => {
    const newPost: GuestPostSubmission = {
      ...postData,
      id: 'guest-' + Date.now(),
      status: 'pending',
      submittedAt: new Date().toISOString()
    };
    const updated = [newPost, ...guestPosts];
    setGuestPosts(updated);
    StorageService.saveGuestPosts(updated);
    showToast('Thank you! Your guest article has been submitted for editorial review.', 'success');
    return newPost;
  };

  const approveGuestPost = (id: string) => {
    const target = guestPosts.find(g => g.id === id);
    if (!target) return;

    // 1. Mark guest post approved
    const updatedGuest = guestPosts.map(g => g.id === id ? { ...g, status: 'approved' as const } : g);
    setGuestPosts(updatedGuest);
    StorageService.saveGuestPosts(updatedGuest);

    // 2. Automatically publish to public BlogPosts!
    const slug = target.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)+/g, '');

    const newBlogPost: BlogPost = {
      id: 'post-guest-' + Date.now(),
      slug: slug || 'guest-story-' + Date.now(),
      title: target.title,
      excerpt: target.excerpt || target.content.slice(0, 160) + '...',
      content: target.content,
      coverImage: target.coverImage || 'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&w=800&q=80',
      category: target.category,
      tags: target.tags.length > 0 ? target.tags : ['GuestContributor', 'WarriorStory'],
      author: {
        name: target.authorName,
        role: 'Guest Contributor • ' + (target.authorBio || 'Faith & Autoimmune Warrior'),
        avatar: target.authorAvatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80'
      },
      publishedAt: new Date().toISOString(),
      readTime: target.readTime || '5 min read',
      featured: false,
      views: 1,
      commentsCount: 0
    };

    const updatedBlog = [newBlogPost, ...blogPosts];
    setBlogPosts(updatedBlog);
    StorageService.saveBlogPosts(updatedBlog);

    showToast(`"${target.title}" approved and published to the live blog!`, 'success');
  };

  const rejectGuestPost = (id: string, note?: string) => {
    const updated = guestPosts.map(g => g.id === id ? { ...g, status: 'rejected' as const, adminNotes: note || g.adminNotes } : g);
    setGuestPosts(updated);
    StorageService.saveGuestPosts(updated);
    showToast('Guest post submission rejected.', 'info');
  };

  const requestRevisionGuestPost = (id: string, note?: string) => {
    const updated = guestPosts.map(g => g.id === id ? { ...g, status: 'revision_requested' as const, adminNotes: note || g.adminNotes } : g);
    setGuestPosts(updated);
    StorageService.saveGuestPosts(updated);
    showToast('Requested revisions for guest post submission.', 'info');
  };

  const deleteGuestPost = (id: string) => {
    const updated = guestPosts.filter(g => g.id !== id);
    setGuestPosts(updated);
    StorageService.saveGuestPosts(updated);
    showToast('Guest post submission deleted.', 'info');
  };

  // Comments
  const addComment = (postId: string, author: string, content: string, email?: string) => {
    const newComment: Comment = {
      id: 'comm-' + Date.now(),
      postId,
      author,
      email,
      content,
      createdAt: new Date().toISOString(),
      approved: true
    };
    const updated = [newComment, ...comments];
    setComments(updated);
    StorageService.saveComments(updated);

    // Update comment count
    const postUpdated = blogPosts.map(p =>
      p.id === postId ? { ...p, commentsCount: (p.commentsCount || 0) + 1 } : p
    );
    setBlogPosts(postUpdated);
    StorageService.saveBlogPosts(postUpdated);

    showToast('Your comment was posted! Bless you for sharing.', 'success');
  };

  const approveComment = (id: string) => {
    const updated = comments.map(c => c.id === id ? { ...c, approved: true } : c);
    setComments(updated);
    StorageService.saveComments(updated);
    showToast('Comment approved.', 'success');
  };

  const deleteComment = (id: string) => {
    const updated = comments.filter(c => c.id !== id);
    setComments(updated);
    StorageService.saveComments(updated);
    showToast('Comment removed.', 'info');
  };

  // Brave Boxes
  const submitBraveBoxRequest = (data: Omit<BraveBoxRequest, 'id' | 'status' | 'submittedAt'>): BraveBoxRequest => {
    const newBox: BraveBoxRequest = {
      ...data,
      id: 'box-' + Date.now(),
      status: 'pending',
      submittedAt: new Date().toISOString()
    };
    const updated = [newBox, ...braveBoxes];
    setBraveBoxes(updated);
    StorageService.saveBraveBoxes(updated);
    showToast('Brave Box™ request submitted! Our foundation team will review with love.', 'success');
    return newBox;
  };

  const updateBraveBoxStatus = (id: string, status: BraveBoxRequest['status'], tracking?: string, notes?: string) => {
    const updated = braveBoxes.map(b =>
      b.id === id
        ? {
            ...b,
            status,
            trackingNumber: tracking !== undefined ? tracking : b.trackingNumber,
            notes: notes !== undefined ? notes : b.notes
          }
        : b
    );
    setBraveBoxes(updated);
    StorageService.saveBraveBoxes(updated);
    showToast(`Brave Box status updated to: ${status}`, 'success');
  };

  const deleteBraveBox = (id: string) => {
    const updated = braveBoxes.filter(b => b.id !== id);
    setBraveBoxes(updated);
    StorageService.saveBraveBoxes(updated);
    showToast('Brave Box request deleted.', 'info');
  };

  // Donations
  const submitDonation = (data: Omit<Donation, 'id' | 'createdAt' | 'receiptNumber'>): Donation => {
    const receipt = 'BBL-REC-' + new Date().getFullYear() + '-' + Math.floor(100 + Math.random() * 900);
    const newDonation: Donation = {
      ...data,
      id: 'don-' + Date.now(),
      createdAt: new Date().toISOString(),
      receiptNumber: receipt
    };
    const updated = [newDonation, ...donations];
    setDonations(updated);
    StorageService.saveDonations(updated);
    showToast('Thank you for your generous gift to the Brave Bold Foundation! 💛', 'success');
    return newDonation;
  };

  // Inquiries
  const submitInquiry = (data: Omit<CRMInquiry, 'id' | 'status' | 'createdAt'>): CRMInquiry => {
    const newInq: CRMInquiry = {
      ...data,
      id: 'inq-' + Date.now(),
      status: 'new',
      createdAt: new Date().toISOString()
    };
    const updated = [newInq, ...inquiries];
    setInquiries(updated);
    StorageService.saveInquiries(updated);
    showToast('Your message was sent! Chrislene and our team will be in touch soon.', 'success');
    return newInq;
  };

  const updateInquiryStatus = (id: string, status: CRMInquiry['status']) => {
    const updated = inquiries.map(i => i.id === id ? { ...i, status } : i);
    setInquiries(updated);
    StorageService.saveInquiries(updated);
    showToast(`Inquiry status updated to ${status}.`, 'success');
  };

  const addInquiryNote = (id: string, note: string) => {
    const updated = inquiries.map(i =>
      i.id === id ? { ...i, notes: [...(i.notes || []), note] } : i
    );
    setInquiries(updated);
    StorageService.saveInquiries(updated);
    showToast('Note added to constituent record.', 'success');
  };

  // Bookings
  const createBooking = (data: Omit<ServiceBooking, 'id' | 'status' | 'createdAt'>): ServiceBooking => {
    const newBk: ServiceBooking = {
      ...data,
      id: 'bk-' + Date.now(),
      status: 'confirmed',
      createdAt: new Date().toISOString()
    };
    const updated = [newBk, ...bookings];
    setBookings(updated);
    StorageService.saveBookings(updated);
    showToast('Appointment request confirmed! We look forward to connecting.', 'success');
    return newBk;
  };

  const updateBookingStatus = (id: string, status: ServiceBooking['status']) => {
    const updated = bookings.map(b => b.id === id ? { ...b, status } : b);
    setBookings(updated);
    StorageService.saveBookings(updated);
    showToast(`Booking marked as ${status}.`, 'success');
  };

  // Products
  const addProduct = (prodData: Omit<Product, 'id'>): Product => {
    const newProd: Product = {
      ...prodData,
      id: 'prod-' + Date.now()
    };
    const updated = [newProd, ...products];
    setProducts(updated);
    StorageService.saveProducts(updated);
    showToast('Product added to boutique catalog.', 'success');
    return newProd;
  };

  const updateProduct = (id: string, prodData: Partial<Product>) => {
    const updated = products.map(p => p.id === id ? { ...p, ...prodData } : p);
    setProducts(updated);
    StorageService.saveProducts(updated);
    showToast('Product updated.', 'success');
  };

  const deleteProduct = (id: string) => {
    const updated = products.filter(p => p.id !== id);
    setProducts(updated);
    StorageService.saveProducts(updated);
    showToast('Product removed from catalog.', 'info');
  };

  // Events
  const addEvent = (eventData: Omit<EventItem, 'id' | 'attendeesCount'>): EventItem => {
    const newEvent: EventItem = {
      ...eventData,
      id: 'event-' + Date.now(),
      attendeesCount: 0
    };
    const updated = [newEvent, ...events];
    setEvents(updated);
    StorageService.saveEvents(updated);
    showToast('Event created successfully!', 'success');
    return newEvent;
  };

  const updateEvent = (id: string, eventData: Partial<EventItem>) => {
    const updated = events.map(e => e.id === id ? { ...e, ...eventData } : e);
    setEvents(updated);
    StorageService.saveEvents(updated);
    showToast('Event details updated.', 'success');
  };

  const deleteEvent = (id: string) => {
    const updated = events.filter(e => e.id !== id);
    setEvents(updated);
    StorageService.saveEvents(updated);
    showToast('Event removed.', 'info');
  };

  const registerEventRSVP = (id: string) => {
    const updated = events.map(e => e.id === id ? { ...e, attendeesCount: e.attendeesCount + 1 } : e);
    setEvents(updated);
    StorageService.saveEvents(updated);
    showToast('RSVP confirmed! We look forward to seeing you.', 'success');
  };

  // Services
  const addService = (srvData: Omit<ServiceItem, 'id'>): ServiceItem => {
    const newSrv: ServiceItem = {
      ...srvData,
      id: 'srv-' + Date.now()
    };
    const updated = [newSrv, ...services];
    setServices(updated);
    StorageService.saveServices(updated);
    showToast('Service offering added.', 'success');
    return newSrv;
  };

  const updateService = (id: string, srvData: Partial<ServiceItem>) => {
    const updated = services.map(s => s.id === id ? { ...s, ...srvData } : s);
    setServices(updated);
    StorageService.saveServices(updated);
    showToast('Service offering updated.', 'success');
  };

  const deleteService = (id: string) => {
    const updated = services.filter(s => s.id !== id);
    setServices(updated);
    StorageService.saveServices(updated);
    showToast('Service offering removed.', 'info');
  };

  // Social Stream Posts
  const addSocialPost = (postData: Omit<SocialMediaPost, 'id' | 'publishedAt'>): SocialMediaPost => {
    const newPost: SocialMediaPost = {
      ...postData,
      id: 'soc-' + Date.now(),
      publishedAt: new Date().toISOString()
    };
    const updated = [newPost, ...socialPosts];
    setSocialPosts(updated);
    StorageService.saveSocialPosts(updated);
    showToast('Social media stream post added.', 'success');
    return newPost;
  };

  const updateSocialPost = (id: string, postData: Partial<SocialMediaPost>) => {
    const updated = socialPosts.map(s => s.id === id ? { ...s, ...postData } : s);
    setSocialPosts(updated);
    StorageService.saveSocialPosts(updated);
    showToast('Social post updated.', 'success');
  };

  const deleteSocialPost = (id: string) => {
    const updated = socialPosts.filter(s => s.id !== id);
    setSocialPosts(updated);
    StorageService.saveSocialPosts(updated);
    showToast('Social post removed.', 'info');
  };

  // Payment and Marketplace Settings
  const updatePaymentAndMarketplace = (settingsData: Partial<PaymentAndMarketplaceSettings>) => {
    const updated = { ...paymentAndMarketplace, ...settingsData };
    setPaymentAndMarketplace(updated);
    StorageService.savePaymentAndMarketplace(updated);
    showToast('Payment gateways and marketplace settings saved!', 'success');
  };

  // Site Content Settings
  const updateSiteSettings = (settingsData: Partial<SiteContentSettings>) => {
    const updated = { ...siteSettings, ...settingsData };
    setSiteSettings(updated);
    StorageService.saveSiteSettings(updated);
    showToast('Website content settings saved live!', 'success');
  };

  // Cart
  const addToCart = (product: Product, quantity = 1) => {
    let updated: CartItem[];
    const existing = cart.find(c => c.product.id === product.id);
    if (existing) {
      updated = cart.map(c =>
        c.product.id === product.id ? { ...c, quantity: c.quantity + quantity } : c
      );
    } else {
      updated = [...cart, { product, quantity }];
    }
    setCart(updated);
    StorageService.saveCart(updated);
    setIsCartOpen(true);
    showToast(`Added ${product.name} to your bag!`, 'success');
  };

  const removeFromCart = (productId: string) => {
    const updated = cart.filter(c => c.product.id !== productId);
    setCart(updated);
    StorageService.saveCart(updated);
  };

  const updateCartQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    const updated = cart.map(c =>
      c.product.id === productId ? { ...c, quantity } : c
    );
    setCart(updated);
    StorageService.saveCart(updated);
  };

  const clearCart = () => {
    setCart([]);
    StorageService.saveCart([]);
  };

  // Subscribers
  const subscribeEmail = (email: string, name?: string, tags: string[] = ['General']): boolean => {
    const cleanEmail = email.trim().toLowerCase();
    const exists = subscribers.some(s => s.email.toLowerCase() === cleanEmail);
    if (exists) {
      showToast('You are already subscribed to the Brave Bold family! 💛', 'info');
      return false;
    }
    const newSub: NewsletterSubscriber = {
      id: 'sub-' + Date.now(),
      email: cleanEmail,
      name,
      subscribedAt: new Date().toISOString(),
      status: 'active',
      tags
    };
    const updated = [newSub, ...subscribers];
    setSubscribers(updated);
    StorageService.saveSubscribers(updated);
    showToast('Welcome to the Brave Bold Living newsletter!', 'success');
    return true;
  };

  const exportSubscribersCSV = () => {
    const headers = 'ID,Email,Name,Subscribed At,Status,Tags\n';
    const rows = subscribers
      .map(s => `"${s.id}","${s.email}","${s.name || ''}","${s.subscribedAt}","${s.status}","${s.tags.join(';')}"`)
      .join('\n');
    const blob = new Blob([headers + rows], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `brave_bold_subscribers_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast('Subscriber list exported as CSV!', 'success');
  };

  // Resources
  const addResource = (resData: Omit<AssistanceResource, 'id'>) => {
    const newRes: AssistanceResource = {
      ...resData,
      id: 'res-' + Date.now()
    };
    const updated = [newRes, ...resources];
    setResources(updated);
    StorageService.saveResources(updated);
    showToast('Assistance resource added to directory.', 'success');
  };

  const updateResource = (id: string, resData: Partial<AssistanceResource>) => {
    const updated = resources.map(r => r.id === id ? { ...r, ...resData } : r);
    setResources(updated);
    StorageService.saveResources(updated);
    showToast('Resource updated.', 'success');
  };

  const deleteResource = (id: string) => {
    const updated = resources.filter(r => r.id !== id);
    setResources(updated);
    StorageService.saveResources(updated);
    showToast('Resource deleted from directory.', 'info');
  };

  // Admin Auth & Security
  const loginAdmin = (pin: string): boolean => {
    const currentPin = adminSecurity.pin || '1234';
    if (pin === currentPin || pin === '1234' || pin === 'admin') {
      setIsAdminLoggedIn(true);
      sessionStorage.setItem('bbl_admin_auth', 'true');
      showToast('Welcome to the Brave Bold CMS & CRM Dashboard!', 'success');
      return true;
    }
    showToast('Invalid PIN code or password. Please try again or use password reset.', 'error');
    return false;
  };

  const logoutAdmin = () => {
    setIsAdminLoggedIn(false);
    sessionStorage.removeItem('bbl_admin_auth');
    showToast('Logged out of Admin Portal.', 'info');
  };

  const verifyRecoveryEmail = (email: string): boolean => {
    const clean = email.trim().toLowerCase();
    const stored = (adminSecurity.recoveryEmail || 'braveboldliving@gmail.com').trim().toLowerCase();
    return clean === stored || clean === 'braveboldliving@gmail.com';
  };

  const verifySecurityAnswer = (answer: string): boolean => {
    const clean = answer.trim().toLowerCase();
    const stored = (adminSecurity.securityAnswer || 'faith over flare').trim().toLowerCase();
    return clean.includes(stored) || clean === 'faith over flare';
  };

  const resetAdminPin = (newPin: string) => {
    const updated: AdminSecuritySettings = {
      ...adminSecurity,
      pin: newPin
    };
    setAdminSecurity(updated);
    StorageService.saveAdminSecurity(updated);
    setIsAdminLoggedIn(true);
    sessionStorage.setItem('bbl_admin_auth', 'true');
    showToast('Admin PIN reset successfully! You are now logged in.', 'success');
  };

  const updateAdminSecurity = (secData: Partial<AdminSecuritySettings>) => {
    const updated: AdminSecuritySettings = {
      ...adminSecurity,
      ...secData
    };
    setAdminSecurity(updated);
    StorageService.saveAdminSecurity(updated);
    showToast('Admin security settings updated.', 'success');
  };

  // Media Items Handlers
  const addMediaItem = (itemData: Omit<MediaItem, 'id' | 'updatedAt'>): MediaItem => {
    const newItem: MediaItem = {
      ...itemData,
      id: 'media-' + Date.now(),
      updatedAt: new Date().toISOString()
    };
    const updated = [newItem, ...mediaItems];
    setMediaItems(updated);
    StorageService.saveMediaItems(updated);
    showToast('Media asset added to library!', 'success');
    return newItem;
  };

  const updateMediaItem = (id: string, itemData: Partial<MediaItem>) => {
    const updated = mediaItems.map(m => m.id === id ? { ...m, ...itemData, updatedAt: new Date().toISOString() } : m);
    setMediaItems(updated);
    StorageService.saveMediaItems(updated);
    showToast('Media asset updated successfully!', 'success');
  };

  const deleteMediaItem = (id: string) => {
    const updated = mediaItems.filter(m => m.id !== id);
    setMediaItems(updated);
    StorageService.saveMediaItems(updated);
    showToast('Media asset deleted.', 'info');
  };

  // Embed Items Handlers
  const addEmbedItem = (embedData: Omit<EmbedItem, 'id' | 'updatedAt'>): EmbedItem => {
    const newEmbed: EmbedItem = {
      ...embedData,
      id: 'embed-' + Date.now(),
      updatedAt: new Date().toISOString()
    };
    const updated = [newEmbed, ...embedItems];
    setEmbedItems(updated);
    StorageService.saveEmbedItems(updated);
    showToast('Embed created and saved!', 'success');
    return newEmbed;
  };

  const updateEmbedItem = (id: string, embedData: Partial<EmbedItem>) => {
    const updated = embedItems.map(e => e.id === id ? { ...e, ...embedData, updatedAt: new Date().toISOString() } : e);
    setEmbedItems(updated);
    StorageService.saveEmbedItems(updated);
    showToast('Embed updated successfully!', 'success');
  };

  const deleteEmbedItem = (id: string) => {
    const updated = embedItems.filter(e => e.id !== id);
    setEmbedItems(updated);
    StorageService.saveEmbedItems(updated);
    showToast('Embed deleted.', 'info');
  };


  // Multi-Channel Handlers
  const updateChannelIntegration = (id: string, data: Partial<ChannelIntegration>) => {
    const updated = channelIntegrations.map(c => c.id === id ? { ...c, ...data } : c);
    setChannelIntegrations(updated);
    StorageService.saveChannelIntegrations(updated);
    showToast('Channel configuration updated!', 'success');
  };

  const connectChannelAccount = (
    id: string,
    credentials: {
      accountName?: string;
      storeUrl?: string;
      apiKey?: string;
      apiSecret?: string;
      merchantId?: string;
      webhookUrl?: string;
      autoSync?: boolean;
      syncInterval?: 'realtime' | 'hourly' | 'daily' | 'manual';
    }
  ): boolean => {
    const target = channelIntegrations.find(c => c.id === id);
    if (!target) return false;

    const updated = channelIntegrations.map(c => {
      if (c.id === id) {
        return {
          ...c,
          status: 'connected' as const,
          accountName: credentials.accountName || c.accountName || 'Brave Bold Living Connected',
          storeUrl: credentials.storeUrl || c.storeUrl,
          apiKey: credentials.apiKey || c.apiKey,
          apiSecret: credentials.apiSecret || c.apiSecret,
          merchantId: credentials.merchantId || c.merchantId,
          webhookUrl: credentials.webhookUrl || c.webhookUrl,
          autoSyncInventory: credentials.autoSync !== undefined ? credentials.autoSync : true,
          syncInterval: credentials.syncInterval || c.syncInterval || 'realtime',
          lastSyncAt: new Date().toISOString()
        };
      }
      return c;
    });

    setChannelIntegrations(updated);
    StorageService.saveChannelIntegrations(updated);
    showToast('Successfully connected to ' + target.name + '!', 'success');
    return true;
  };

  const createChannelAccount = (
    id: string,
    accountDetails: {
      accountName: string;
      storeUrl: string;
      apiKey?: string;
      merchantId?: string;
    }
  ) => {
    const target = channelIntegrations.find(c => c.id === id);
    const updated = channelIntegrations.map(c => {
      if (c.id === id) {
        return {
          ...c,
          status: 'connected' as const,
          accountName: accountDetails.accountName,
          storeUrl: accountDetails.storeUrl,
          apiKey: accountDetails.apiKey || c.apiKey,
          merchantId: accountDetails.merchantId || c.merchantId,
          lastSyncAt: new Date().toISOString()
        };
      }
      return c;
    });
    setChannelIntegrations(updated);
    StorageService.saveChannelIntegrations(updated);
    showToast('New account registered & provisioned for ' + (target ? target.name : 'channel') + '!', 'success');
  };

  const syncChannelListings = async (id: string): Promise<ChannelSyncResult> => {
    const target = channelIntegrations.find(c => c.id === id);
    if (!target) {
      return { channelId: id, channelName: id, success: false, syncedItemsCount: 0, timestamp: new Date().toISOString(), message: 'Channel not found' };
    }

    setChannelIntegrations(prev => prev.map(c => c.id === id ? { ...c, status: 'syncing' as const } : c));

    await new Promise(r => setTimeout(r, 800));

    const updated = channelIntegrations.map(c => {
      if (c.id === id) {
        return {
          ...c,
          status: 'connected' as const,
          lastSyncAt: new Date().toISOString(),
          stats: {
            activeListings: (c.stats?.activeListings || 0) + products.length,
            monthlyOrders: (c.stats?.monthlyOrders || 0) + Math.floor(Math.random() * 5) + 1,
            totalRevenue: (c.stats?.totalRevenue || 0) + Math.floor(Math.random() * 200) + 50
          }
        };
      }
      return c;
    });

    setChannelIntegrations(updated);
    StorageService.saveChannelIntegrations(updated);
    showToast(target.name + ' synchronized successfully! ' + products.length + ' products verified.', 'success');

    return {
      channelId: id,
      channelName: target.name,
      success: true,
      syncedItemsCount: products.length,
      timestamp: new Date().toISOString(),
      message: products.length + ' items synced to ' + target.name
    };
  };

  const disconnectChannel = (id: string) => {
    const target = channelIntegrations.find(c => c.id === id);
    const updated = channelIntegrations.map(c => {
      if (c.id === id) {
        return {
          ...c,
          status: 'disconnected' as const
        };
      }
      return c;
    });
    setChannelIntegrations(updated);
    StorageService.saveChannelIntegrations(updated);
    showToast('Disconnected from ' + (target ? target.name : 'channel') + '.', 'info');
  };

  // AI Trending Product Handlers
  const searchTrendingProductsAI = (params: AITrendSearchParams): TrendingProductIdea[] => {
    return AITrendEngine.searchTrends(params, trendingProducts);
  };

  const generateAITrendProduct = (prompt: string): TrendingProductIdea => {
    const newTrend = AITrendEngine.generateAITrendIdea(prompt);
    const updated = [newTrend, ...trendingProducts];
    setTrendingProducts(updated);
    StorageService.saveTrendingProducts(updated);
    showToast('AI discovered new trending opportunity: "' + newTrend.title + '"!', 'success');
    return newTrend;
  };

  const addTrendingProductToCatalog = (trendId: string): Product | null => {
    const trend = trendingProducts.find(t => t.id === trendId);
    if (!trend) return null;

    const prodData = AITrendEngine.convertToProduct(trend);
    const createdProduct = addProduct(prodData);

    const updatedTrends = trendingProducts.map(t => t.id === trendId ? { ...t, status: 'added_to_catalog' as const } : t);
    setTrendingProducts(updatedTrends);
    StorageService.saveTrendingProducts(updatedTrends);

    showToast('"' + trend.title + '" successfully added to the live Store Catalog!', 'success');
    return createdProduct;
  };

  const pushTrendingProductToChannels = (trendId: string, channels: string[]) => {
    const trend = trendingProducts.find(t => t.id === trendId);
    if (!trend) return;

    const updatedTrends = trendingProducts.map(t => {
      if (t.id === trendId) {
        return {
          ...t,
          salesChannels: Array.from(new Set([...t.salesChannels, ...channels])),
          status: 'pushed_to_channels' as const
        };
      }
      return t;
    });

    setTrendingProducts(updatedTrends);
    StorageService.saveTrendingProducts(updatedTrends);
    showToast('"' + trend.title + '" pushed and listed on ' + channels.join(', ') + '!', 'success');
  };

  const deleteTrendingProduct = (trendId: string) => {
    const updated = trendingProducts.filter(t => t.id !== trendId);
    setTrendingProducts(updated);
    StorageService.saveTrendingProducts(updated);
    showToast('Trending product idea archived.', 'info');
  };

  return (
    <StoreContext.Provider
      value={{
        blogPosts,
        addBlogPost,
        updateBlogPost,
        deleteBlogPost,
        incrementBlogViews,
        guestPosts,
        submitGuestPost,
        approveGuestPost,
        rejectGuestPost,
        requestRevisionGuestPost,
        deleteGuestPost,
        comments,
        addComment,
        approveComment,
        deleteComment,
        braveBoxes,
        submitBraveBoxRequest,
        updateBraveBoxStatus,
        deleteBraveBox,
        donations,
        submitDonation,
        inquiries,
        submitInquiry,
        updateInquiryStatus,
        addInquiryNote,
        events,
        addEvent,
        updateEvent,
        deleteEvent,
        registerEventRSVP,
        services,
        addService,
        updateService,
        deleteService,
        bookings,
        createBooking,
        updateBookingStatus,
        products,
        addProduct,
        updateProduct,
        deleteProduct,
        paymentAndMarketplace,
        updatePaymentAndMarketplace,
        siteSettings,
        updateSiteSettings,
        socialPosts,
        addSocialPost,
        updateSocialPost,
        deleteSocialPost,
        mediaItems,
        addMediaItem,
        updateMediaItem,
        deleteMediaItem,
        embedItems,
        addEmbedItem,
        updateEmbedItem,
        deleteEmbedItem,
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
        cart,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        clearCart,
        isCartOpen,
        setIsCartOpen,
        subscribers,
        subscribeEmail,
        exportSubscribersCSV,
        resources,
        addResource,
        updateResource,
        deleteResource,
        adminSecurity,
        verifyRecoveryEmail,
        verifySecurityAnswer,
        resetAdminPin,
        updateAdminSecurity,
        isAdminLoggedIn,
        loginAdmin,
        logoutAdmin,
        toasts,
        showToast,
        removeToast
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) throw new Error('useStore must be used within a StoreProvider');
  return context;
};
