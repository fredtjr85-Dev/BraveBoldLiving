import { Product } from '../types';

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'prod-1',
    name: 'Motivational Two-Tier Bento Box - Be Brave, Be Bold, Live Fearlessly',
    slug: 'motivational-two-tier-bento-box',
    price: 16.93,
    originalPrice: 22.00,
    category: 'Lifestyle & Wellness',
    description: 'Keep your meals organized and your spirit inspired with this dual-tier, BPA-free bento lunch box featuring our signature Brave Bold Living emblem. Perfect for mindful meal prepping and dietary management.',
    features: [
      'Two stackable leak-resistant compartments',
      'Built-in utensil set with secure strap',
      'Microwave, freezer, and dishwasher safe (top rack)',
      'BPA-free food-grade durable materials'
    ],
    images: [
      'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=80'
    ],
    inStock: true,
    rating: 4.9,
    badge: 'Best Seller'
  },
  {
    id: 'prod-2',
    name: 'Bold Lion Fleece Blanket for Courage and Inspiration',
    slug: 'bold-lion-fleece-blanket',
    price: 27.03,
    originalPrice: 35.00,
    category: 'Home & Comfort',
    description: 'Wrap yourself in warmth, courage, and unconditional comfort. Made from ultra-soft plush microfiber fleece with an inspirational lion emblem reminding you of the strength inside you.',
    features: [
      'Luxuriously soft high-pile microfiber fleece',
      'Generous 50" x 60" throw size for sofa or hospital bed',
      'Hypoallergenic, breathable, and machine washable',
      'Warm terracotta & cream signature color palette'
    ],
    images: [
      'https://images.unsplash.com/photo-1580301762395-21ce84d00bc6?auto=format&fit=crop&w=800&q=80'
    ],
    inStock: true,
    rating: 5.0,
    badge: 'Warrior Favorite'
  },
  {
    id: 'prod-3',
    name: 'Be Strong & Courageous Faux Suede Square Pillow',
    slug: 'be-strong-courageous-pillow',
    price: 24.08,
    category: 'Home & Comfort',
    description: 'Add an inspiring touch of elegance and faith to your living room or sanctuary. Premium faux suede finish with Joshua 1:9 / Brave Bold Living typography.',
    features: [
      'Soft-touch brushed faux suede exterior',
      'Concealed zipper with polyester insert included',
      'Double-sided inspirational print',
      '18" x 18" statement dimension'
    ],
    images: [
      'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=800&q=80'
    ],
    inStock: true,
    rating: 4.8
  },
  {
    id: 'prod-4',
    name: 'Be Strong & Courageous Unisex Softstyle T-Shirt',
    slug: 'be-strong-courageous-tshirt',
    price: 16.15,
    category: 'Apparel',
    description: 'Crafted from 100% ring-spun ultra-soft cotton, this tee offers a comfortable, modern retail fit that declares courage wherever you step.',
    features: [
      '100% combed ring-spun soft cotton',
      'Pre-shrunk fabric with tear-away label for sensitive skin',
      'Unisex modern tailored fit',
      'Available in Sand, Terracotta, and Espresso'
    ],
    images: [
      'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=800&q=80'
    ],
    inStock: true,
    rating: 4.9
  },
  {
    id: 'prod-5',
    name: 'Stainless Steel Water Bottle with Straw Lid',
    slug: 'stainless-steel-water-bottle',
    price: 35.00,
    category: 'Lifestyle & Wellness',
    description: 'Stay hydrated with double-wall vacuum insulation that keeps water ice-cold for 24 hours or soothing herbal teas hot for 12 hours. Featuring a leakproof flip straw lid.',
    features: [
      '32 oz capacity with easy-carry handle',
      'Double-wall 18/8 food-grade stainless steel',
      'Zero condensation and powder-coated matte finish',
      'BPA and phthalate free'
    ],
    images: [
      'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=800&q=80'
    ],
    inStock: true,
    rating: 5.0
  },
  {
    id: 'prod-6',
    name: 'Brave Bold 90-Day Guided Reflection & Prayer Journal',
    slug: 'brave-bold-guided-journal',
    price: 18.50,
    category: 'Stationery & Faith',
    description: 'A 90-day intentional companion filled with daily scripture prompts, gratitude logs, symptom & energy tracking spaces, and prayers for overcoming adversity.',
    features: [
      'Gold foil embossed hardcover with ribbon bookmark',
      '120 gsm bleed-resistant acid-free pages',
      'Daily morning intention and evening gratitude check-ins',
      'Weekly soul-care & health reflection spreads'
    ],
    images: [
      'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=800&q=80'
    ],
    inStock: true,
    rating: 4.9,
    badge: 'New Release'
  }
];

export const PRODUCT_CATEGORIES = [
  'All Products',
  'Lifestyle & Wellness',
  'Home & Comfort',
  'Apparel',
  'Stationery & Faith'
];
