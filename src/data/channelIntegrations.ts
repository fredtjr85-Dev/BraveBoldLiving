import { ChannelIntegration } from '../types';

export const INITIAL_CHANNEL_INTEGRATIONS: ChannelIntegration[] = [
  {
    "id": "printify",
    "name": "Printify",
    "tagline": "Leading Print-on-Demand Network (900+ Custom Products & Apparel)",
    "category": "pod_vendor",
    "status": "connected",
    "badgeColor": "bg-emerald-600",
    "accountName": "Brave Bold Living Official",
    "storeUrl": "https://printify.com/app/store/1284920",
    "apiKey": "pk_live_bbl_98a76f54e3d21c0b",
    "merchantId": "store_bbl_1284920",
    "webhookUrl": "https://brave-bold-living.hatchable.site/api/webhooks/printify",
    "autoSyncInventory": true,
    "syncInterval": "realtime",
    "lastSyncAt": "2026-08-21T16:00:17.701Z",
    "orderRoutingEnabled": true,
    "signupUrl": "https://printify.com/signup/",
    "docsUrl": "https://printify.com/guide/",
    "featuresSupported": [
      "Auto Order Routing",
      "Mockup Sync",
      "Live Tracking",
      "Global Print Providers"
    ],
    "stats": {
      "activeListings": 18,
      "monthlyOrders": 42,
      "totalRevenue": 1540
    },
    "setupGuide": [
      {
        "step": 1,
        "title": "Create Printify Account",
        "instruction": "Sign up for a free Printify Merchant account or log into your existing account.",
        "linkText": "Open Printify Signup",
        "linkUrl": "https://printify.com/signup/"
      },
      {
        "step": 2,
        "title": "Generate API Key",
        "instruction": "Go to Settings > API in Printify, click \"Generate new token\", copy your secret API token, and paste it into the credentials modal."
      },
      {
        "step": 3,
        "title": "Set Store ID & Webhook",
        "instruction": "Find your Store ID in My Account and register the Brave Bold Living webhook URL for instant fulfillment updates."
      }
    ]
  },
  {
    "id": "printful",
    "name": "Printful",
    "tagline": "Premium Embroidery, DTG Printing & Custom Branded Packaging",
    "category": "pod_vendor",
    "status": "connected",
    "badgeColor": "bg-rose-600",
    "accountName": "Brave Bold Foundation Merch",
    "storeUrl": "https://www.printful.com/dashboard/default",
    "apiKey": "pf_live_77218bb409ce81",
    "merchantId": "pf_store_99410",
    "webhookUrl": "https://brave-bold-living.hatchable.site/api/webhooks/printful",
    "autoSyncInventory": true,
    "syncInterval": "hourly",
    "lastSyncAt": "2026-08-21T14:35:17.702Z",
    "orderRoutingEnabled": true,
    "signupUrl": "https://www.printful.com/auth/register",
    "docsUrl": "https://developers.printful.com/docs/",
    "featuresSupported": [
      "Embroidery",
      "Eco-friendly Garments",
      "Custom Pack-ins",
      "Automatic Fulfill"
    ],
    "stats": {
      "activeListings": 12,
      "monthlyOrders": 28,
      "totalRevenue": 980
    },
    "setupGuide": [
      {
        "step": 1,
        "title": "Sign Up for Printful",
        "instruction": "Create a Printful account with your nonprofit or business email address.",
        "linkText": "Printful Register",
        "linkUrl": "https://www.printful.com/auth/register"
      },
      {
        "step": 2,
        "title": "Create Private Token",
        "instruction": "Navigate to Stores > Developer API and create a Read/Write OAuth token."
      },
      {
        "step": 3,
        "title": "Link Catalog",
        "instruction": "Paste your Printful API Key and Store ID to activate automatic product publishing."
      }
    ]
  },
  {
    "id": "tiktok_shop",
    "name": "TikTok Shop",
    "tagline": "Viral Social Commerce, Live Shopping & Creator Affiliate Network",
    "category": "marketplace",
    "status": "connected",
    "badgeColor": "bg-stone-900",
    "accountName": "@braveboldliving.shop",
    "storeUrl": "https://shop.tiktok.com/view/product/bbl-live",
    "apiKey": "tt_app_key_84920485912",
    "merchantId": "tt_seller_US_992014",
    "webhookUrl": "https://brave-bold-living.hatchable.site/api/webhooks/tiktok",
    "autoSyncInventory": true,
    "syncInterval": "realtime",
    "lastSyncAt": "2026-08-21T15:40:17.702Z",
    "orderRoutingEnabled": true,
    "signupUrl": "https://seller-us.tiktok.com/account/register",
    "docsUrl": "https://partner.tiktokshop.com/doc/page/63fdbca8",
    "featuresSupported": [
      "In-Feed Video Shopping",
      "Creator Affiliates",
      "Live Stream Buy Button",
      "Flash Deals"
    ],
    "stats": {
      "activeListings": 14,
      "monthlyOrders": 65,
      "totalRevenue": 2450
    },
    "setupGuide": [
      {
        "step": 1,
        "title": "Register as US Seller",
        "instruction": "Apply for TikTok Shop Seller Center with your registered business ID or 501(c)(3) EIN.",
        "linkText": "TikTok Seller Portal",
        "linkUrl": "https://seller-us.tiktok.com/account/register"
      },
      {
        "step": 2,
        "title": "Link TikTok Account",
        "instruction": "Authorize @braveboldliving official handle to enable storefront showcase tab."
      },
      {
        "step": 3,
        "title": "Sync Catalog & Warehouse",
        "instruction": "Connect your Printify/Printful warehouse address for fast TikTok delivery tracking."
      }
    ]
  },
  {
    "id": "amazon",
    "name": "Amazon Storefront",
    "tagline": "Prime 2-Day Delivery & Amazon Nonprofit / Brand Registry",
    "category": "marketplace",
    "status": "connected",
    "badgeColor": "bg-amber-600",
    "accountName": "Brave Bold Living Brand Store",
    "storeUrl": "https://www.amazon.com/braveboldliving",
    "merchantId": "AMZN_SELLER_A29148592",
    "apiKey": "amzn_sp_api_token_bbl980",
    "autoSyncInventory": true,
    "syncInterval": "hourly",
    "lastSyncAt": "2026-08-21T13:25:17.702Z",
    "orderRoutingEnabled": true,
    "signupUrl": "https://sell.amazon.com/register",
    "docsUrl": "https://developer-docs.amazon.com/sp-api/",
    "featuresSupported": [
      "Prime Eligibility",
      "Brand Registry Store",
      "A+ Content",
      "Amazon Ads"
    ],
    "stats": {
      "activeListings": 8,
      "monthlyOrders": 35,
      "totalRevenue": 1320
    },
    "setupGuide": [
      {
        "step": 1,
        "title": "Amazon Seller Account",
        "instruction": "Create an Amazon Professional Seller account or link your Brand Registry profile.",
        "linkText": "Amazon Seller Center",
        "linkUrl": "https://sell.amazon.com/register"
      },
      {
        "step": 2,
        "title": "SP-API Authorize",
        "instruction": "Grant Selling Partner API permissions to sync listings and retrieve FBA/FBM orders."
      }
    ]
  },
  {
    "id": "zeffy",
    "name": "Zeffy 100% Free Store",
    "tagline": "Zero Platform Fees (100% of Merchandise Proceeds Support Foundation)",
    "category": "nonprofit_payment",
    "status": "connected",
    "badgeColor": "bg-teal-600",
    "accountName": "The Brave Bold Foundation Inc.",
    "storeUrl": "https://www.zeffy.com/en-US/ticketing/brave-bold-merch",
    "merchantId": "zeffy_org_bbl_501c3",
    "autoSyncInventory": true,
    "syncInterval": "realtime",
    "lastSyncAt": "2026-08-21T16:10:17.702Z",
    "orderRoutingEnabled": true,
    "signupUrl": "https://www.zeffy.com/en-US/sign-up",
    "docsUrl": "https://support.zeffy.com/",
    "featuresSupported": [
      "0% Transaction Fees",
      "Tax Receipts Auto-Issue",
      "Custom Donation Add-on",
      "Ticketing"
    ],
    "stats": {
      "activeListings": 16,
      "monthlyOrders": 54,
      "totalRevenue": 2890
    },
    "setupGuide": [
      {
        "step": 1,
        "title": "Verify 501(c)(3) Nonprofit",
        "instruction": "Sign up on Zeffy using your registered foundation EIN for free non-profit verification.",
        "linkText": "Zeffy Non-Profit Signup",
        "linkUrl": "https://www.zeffy.com/en-US/sign-up"
      },
      {
        "step": 2,
        "title": "Paste Storefront URL",
        "instruction": "Copy your Zeffy ticketing or e-store URL and link it to enable zero-fee checkout."
      }
    ]
  },
  {
    "id": "shopify",
    "name": "Shopify Store",
    "tagline": "Direct-to-Consumer Flagship Store & Buy Button Embeds",
    "category": "ecommerce",
    "status": "connected",
    "badgeColor": "bg-emerald-700",
    "accountName": "shop.braveboldliving.com",
    "storeUrl": "https://brave-bold-living.myshopify.com",
    "apiKey": "shpat_9812401825910248",
    "merchantId": "shopify_store_84920",
    "webhookUrl": "https://brave-bold-living.hatchable.site/api/webhooks/shopify",
    "autoSyncInventory": true,
    "syncInterval": "realtime",
    "lastSyncAt": "2026-08-21T15:25:17.702Z",
    "orderRoutingEnabled": true,
    "signupUrl": "https://www.shopify.com/free-trial",
    "docsUrl": "https://shopify.dev/docs",
    "featuresSupported": [
      "Shop Pay 1-Click Checkout",
      "Buy Button Widget",
      "Custom Domain",
      "Discount Codes"
    ],
    "stats": {
      "activeListings": 22,
      "monthlyOrders": 48,
      "totalRevenue": 2180
    },
    "setupGuide": [
      {
        "step": 1,
        "title": "Sign Up for Shopify",
        "instruction": "Create a Shopify store or connect your existing myshopify.com domain.",
        "linkText": "Shopify Portal",
        "linkUrl": "https://www.shopify.com/free-trial"
      },
      {
        "step": 2,
        "title": "Create Custom App Token",
        "instruction": "Go to Settings > Apps and sales channels > Develop apps > Create app, assign Products/Orders scopes, and copy the Admin API token."
      }
    ]
  },
  {
    "id": "etsy",
    "name": "Etsy Shop",
    "tagline": "Targeted Marketplace for Faith, Affirmations, Journals & Handcrafted Care",
    "category": "marketplace",
    "status": "needs_auth",
    "badgeColor": "bg-orange-600",
    "accountName": "BraveBoldLivingShop",
    "storeUrl": "https://www.etsy.com/shop/BraveBoldLivingShop",
    "signupUrl": "https://www.etsy.com/sell",
    "docsUrl": "https://developers.etsy.com/documentation/",
    "autoSyncInventory": false,
    "syncInterval": "daily",
    "orderRoutingEnabled": true,
    "featuresSupported": [
      "Faith/Devotional Shoppers",
      "Digital Download Bundles",
      "Personalized Gift Notes"
    ],
    "stats": {
      "activeListings": 6,
      "monthlyOrders": 14,
      "totalRevenue": 490
    },
    "setupGuide": [
      {
        "step": 1,
        "title": "Open Etsy Shop",
        "instruction": "Register your shop on Etsy with your brand name BraveBoldLivingShop.",
        "linkText": "Open Etsy Shop",
        "linkUrl": "https://www.etsy.com/sell"
      },
      {
        "step": 2,
        "title": "Integrate Printify / Printful with Etsy",
        "instruction": "Connect your Printify account to your Etsy store for automatic order dispatch."
      }
    ]
  },
  {
    "id": "walmart",
    "name": "Walmart Marketplace",
    "tagline": "Expand Reach Across Walmart Online Marketplace & WFS Logistics",
    "category": "marketplace",
    "status": "disconnected",
    "badgeColor": "bg-blue-600",
    "storeUrl": "https://www.walmart.com/seller/braveboldliving",
    "signupUrl": "https://marketplace.walmart.com/",
    "docsUrl": "https://developer.walmart.com/",
    "autoSyncInventory": false,
    "syncInterval": "daily",
    "orderRoutingEnabled": false,
    "featuresSupported": [
      "Walmart 2-Day Delivery",
      "Walmart Restock Alerts",
      "Mass Consumer Audience"
    ],
    "setupGuide": [
      {
        "step": 1,
        "title": "Apply to Sell on Walmart",
        "instruction": "Submit seller application with your US Business Tax ID (EIN).",
        "linkText": "Walmart Seller Portal",
        "linkUrl": "https://marketplace.walmart.com/"
      },
      {
        "step": 2,
        "title": "Client ID & Private Key",
        "instruction": "Generate developer credentials from Walmart Seller Center API keys section."
      }
    ]
  },
  {
    "id": "ebay",
    "name": "eBay for Charity Store",
    "tagline": "Auction & Fixed Price Marketplace with Tax-Deductible Donation Integration",
    "category": "marketplace",
    "status": "disconnected",
    "badgeColor": "bg-yellow-600",
    "storeUrl": "https://www.ebay.com/usr/braveboldliving",
    "signupUrl": "https://charity.ebay.com/help/charity-seller-guide",
    "docsUrl": "https://developer.ebay.com/",
    "autoSyncInventory": false,
    "syncInterval": "daily",
    "orderRoutingEnabled": false,
    "featuresSupported": [
      "eBay for Charity Ribbon",
      "100% Tax Receipt Giving",
      "Auction Fundraisers"
    ],
    "setupGuide": [
      {
        "step": 1,
        "title": "Enroll in eBay for Charity",
        "instruction": "Enroll The Brave Bold Foundation via PayPal Giving Fund on eBay Charity portal.",
        "linkText": "eBay Charity Guide",
        "linkUrl": "https://charity.ebay.com/help/charity-seller-guide"
      },
      {
        "step": 2,
        "title": "Connect eBay Account",
        "instruction": "Authorize eBay seller OAuth access to route merchandise sales."
      }
    ]
  },
  {
    "id": "temu",
    "name": "Temu Marketplace",
    "tagline": "High-Volume Global Value Shopping Channel & Direct Warehouse Routing",
    "category": "marketplace",
    "status": "disconnected",
    "badgeColor": "bg-amber-700",
    "storeUrl": "https://www.temu.com/seller-bbl",
    "signupUrl": "https://seller.kuajingmaihuo.com/login/register",
    "docsUrl": "https://seller.kuajingmaihuo.com/main/help-center",
    "autoSyncInventory": false,
    "syncInterval": "daily",
    "orderRoutingEnabled": false,
    "featuresSupported": [
      "Global Consumer Reach",
      "Fast Fulfillment Integration",
      "Volume Distribution"
    ],
    "setupGuide": [
      {
        "step": 1,
        "title": "Register as Temu Local-to-Local Seller",
        "instruction": "Open a US merchant account on the Temu Seller Portal.",
        "linkText": "Temu Seller Registration",
        "linkUrl": "https://seller.kuajingmaihuo.com/login/register"
      },
      {
        "step": 2,
        "title": "Assign US Warehouse",
        "instruction": "Configure your Printify/Printful US hub for 3-5 business day shipping."
      }
    ]
  },
  {
    "id": "gelato",
    "name": "Gelato POD",
    "tagline": "Sustainable On-Demand Production in 32 Countries (Wall Art, Apparel & Mugs)",
    "category": "pod_vendor",
    "status": "disconnected",
    "badgeColor": "bg-sky-600",
    "signupUrl": "https://www.gelato.com/signup",
    "docsUrl": "https://gelato.com/api-docs",
    "autoSyncInventory": false,
    "syncInterval": "daily",
    "orderRoutingEnabled": false,
    "featuresSupported": [
      "Carbon-neutral Shipping",
      "Local Printing in 32 Countries",
      "Fine Art Paper Printing"
    ],
    "setupGuide": [
      {
        "step": 1,
        "title": "Create Gelato Account",
        "instruction": "Sign up for Gelato and generate a personal API access key.",
        "linkText": "Gelato Signup",
        "linkUrl": "https://www.gelato.com/signup"
      }
    ]
  },
  {
    "id": "spring",
    "name": "Spring (Teespring)",
    "tagline": "Social Bio Commerce & YouTube Merch Shelf Integration",
    "category": "pod_vendor",
    "status": "disconnected",
    "badgeColor": "bg-emerald-500",
    "signupUrl": "https://www.spri.ng/start-selling",
    "autoSyncInventory": false,
    "syncInterval": "daily",
    "orderRoutingEnabled": false,
    "featuresSupported": [
      "YouTube Merch Shelf",
      "Instagram Shopping Tagging",
      "Linktree Shop Integration"
    ],
    "setupGuide": [
      {
        "step": 1,
        "title": "Sign Up for Spring",
        "instruction": "Create a creator store on Spring and connect it to YouTube & Instagram.",
        "linkText": "Spring Creator Signup",
        "linkUrl": "https://www.spri.ng/start-selling"
      }
    ]
  },
  {
    "id": "woocommerce",
    "name": "WooCommerce",
    "tagline": "Self-Hosted WordPress E-Commerce Integration",
    "category": "ecommerce",
    "status": "disconnected",
    "badgeColor": "bg-purple-700",
    "signupUrl": "https://woocommerce.com/",
    "docsUrl": "https://woocommerce.github.io/woocommerce-rest-api-docs/",
    "autoSyncInventory": false,
    "syncInterval": "daily",
    "orderRoutingEnabled": false,
    "featuresSupported": [
      "REST API v3",
      "Full Data Ownership",
      "Custom Extensions"
    ],
    "setupGuide": [
      {
        "step": 1,
        "title": "Generate REST API Keys",
        "instruction": "In WordPress, go to WooCommerce > Settings > Advanced > REST API and create a Read/Write key."
      }
    ]
  },
  {
    "id": "stripe",
    "name": "Stripe Direct Gateway",
    "tagline": "Direct Credit Card, Apple Pay, Google Pay & Recurring Giving",
    "category": "nonprofit_payment",
    "status": "connected",
    "badgeColor": "bg-indigo-600",
    "accountName": "Brave Bold Living Stripe Merchant",
    "apiKey": "pk_live_51M09bblStripeKey9901",
    "autoSyncInventory": true,
    "syncInterval": "realtime",
    "lastSyncAt": "2026-08-21T16:15:17.702Z",
    "orderRoutingEnabled": true,
    "signupUrl": "https://dashboard.stripe.com/register",
    "docsUrl": "https://stripe.com/docs",
    "featuresSupported": [
      "Apple Pay & Google Pay",
      "Recurring Subscriptions",
      "Instant Payouts"
    ],
    "setupGuide": [
      {
        "step": 1,
        "title": "Create Stripe Account",
        "instruction": "Sign up or log in to your Stripe dashboard.",
        "linkText": "Stripe Dashboard",
        "linkUrl": "https://dashboard.stripe.com/register"
      }
    ]
  },
  {
    "id": "faire",
    "name": "Faire Wholesale Marketplace",
    "tagline": "B2B Wholesale Distribution to Hospital Gift Shops, Spas & Faith Boutiques",
    "category": "wholesale",
    "status": "disconnected",
    "badgeColor": "bg-stone-800",
    "signupUrl": "https://www.faire.com/apply",
    "docsUrl": "https://faire.github.io/external-api-docs/",
    "autoSyncInventory": false,
    "syncInterval": "daily",
    "orderRoutingEnabled": false,
    "featuresSupported": [
      "Wholesale Case Packs",
      "Net 60 Terms for Retailers",
      "B2B Bulk Orders"
    ],
    "setupGuide": [
      {
        "step": 1,
        "title": "Apply to Sell on Faire",
        "instruction": "Apply to list your brand in the Faire wholesale marketplace for independent retailers.",
        "linkText": "Faire Brand Application",
        "linkUrl": "https://www.faire.com/apply"
      }
    ]
  },
  {
    "id": "customcat",
    "name": "CustomCat",
    "tagline": "Fast US Fulfillment for Athletic Wear, Blankets & High-Volume Merch",
    "category": "pod_vendor",
    "status": "disconnected",
    "badgeColor": "bg-orange-700",
    "signupUrl": "https://customcat.com/signup",
    "docsUrl": "https://customcat.com/api",
    "autoSyncInventory": false,
    "syncInterval": "daily",
    "orderRoutingEnabled": false,
    "featuresSupported": [
      "2-3 Day Production",
      "Sublimation Blankets",
      "Activewear & Caps"
    ],
    "setupGuide": [
      {
        "step": 1,
        "title": "Open CustomCat Account",
        "instruction": "Sign up on CustomCat to access bulk athletic apparel and home goods.",
        "linkText": "CustomCat Signup",
        "linkUrl": "https://customcat.com/signup"
      }
    ]
  }
];
