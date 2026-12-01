import { INITIAL_BLOG_POSTS } from '../data/blogs';

export const SITE_URL = 'https://braveboldliving.com';
export const SITE_NAME = 'Brave Bold Living & Foundation';
export const DEFAULT_IMAGE = `${SITE_URL}/logo.png`;
export const DEFAULT_IMAGE_ALT = 'Brave Bold Living & Foundation logo';
export const DEFAULT_ROBOTS = 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';
export const NOINDEX_ROBOTS = 'noindex, follow';

export interface SeoConfig {
  title: string;
  description: string;
  canonical: string;
  robots: string;
  type: 'website' | 'article';
  image: string;
  imageAlt: string;
  publishedAt?: string;
  section?: string;
  tags?: string[];
  jsonLd: Record<string, unknown>;
}

const organization = {
  '@type': 'NGO',
  '@id': `${SITE_URL}/#organization`,
  name: SITE_NAME,
  alternateName: ['Brave Bold Living', 'The Brave Bold Foundation'],
  url: `${SITE_URL}/`,
  logo: DEFAULT_IMAGE,
  image: DEFAULT_IMAGE,
  description:
    'A faith and wellness platform and 501(c)(3) nonprofit foundation empowering individuals and families affected by Crohn’s, IBS, HS, lupus, and chronic illness to live boldly in faith and courage.',
  email: 'braveboldliving@gmail.com',
  telephone: '+1-646-319-8847',
  founder: {
    '@type': 'Person',
    name: 'Chrislene Terilus',
    jobTitle: 'Founder, Brave Bold Living & Foundation',
  },
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'general inquiries',
    email: 'braveboldliving@gmail.com',
    telephone: '+1-646-319-8847',
    url: `${SITE_URL}/contact`,
  },
  sameAs: [
    'https://instagram.com/braveboldliving',
    'https://facebook.com/braveboldliving',
    'https://youtube.com/@braveboldliving',
    'https://tiktok.com/@braveboldliving',
  ],
  knowsAbout: [
    'Crohn’s disease',
    'Irritable bowel syndrome',
    'Hidradenitis suppurativa',
    'Lupus',
    'Chronic illness support',
    'Faith and wellness',
    'Autoimmune support',
    'Care packages',
    'Patient advocacy',
  ],
};

const website = {
  '@type': 'WebSite',
  '@id': `${SITE_URL}/#website`,
  name: SITE_NAME,
  alternateName: 'Brave Bold Living',
  url: `${SITE_URL}/`,
  publisher: { '@id': `${SITE_URL}/#organization` },
  inLanguage: 'en-US',
};

function absoluteUrl(pathOrUrl: string): string {
  if (pathOrUrl.startsWith('http://') || pathOrUrl.startsWith('https://')) return pathOrUrl;
  return `${SITE_URL}${pathOrUrl.startsWith('/') ? pathOrUrl : `/${pathOrUrl}`}`;
}

function normalizePath(pathname: string): string {
  if (!pathname || pathname === '/') return '/';
  return pathname.replace(/\/+$/, '') || '/';
}

function truncateDescription(value: string, maxLength = 165): string {
  const clean = value.replace(/\s+/g, ' ').trim();
  if (clean.length <= maxLength) return clean;
  const shortened = clean.slice(0, maxLength - 1);
  const lastSpace = shortened.lastIndexOf(' ');
  return `${shortened.slice(0, lastSpace > 80 ? lastSpace : shortened.length).trim()}…`;
}

function breadcrumb(items: Array<{ name: string; path: string }>) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

function webPageJsonLd(config: Omit<SeoConfig, 'jsonLd'>, breadcrumbItems?: Array<{ name: string; path: string }>) {
  const graph: Array<Record<string, unknown>> = [
    organization,
    website,
    {
      '@type': 'WebPage',
      '@id': `${config.canonical}#webpage`,
      url: config.canonical,
      name: config.title,
      description: config.description,
      isPartOf: { '@id': `${SITE_URL}/#website` },
      about: { '@id': `${SITE_URL}/#organization` },
      primaryImageOfPage: {
        '@type': 'ImageObject',
        url: config.image,
      },
      inLanguage: 'en-US',
    },
  ];

  if (breadcrumbItems?.length) graph.push(breadcrumb(breadcrumbItems));

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}

const routeSeo: Record<string, Omit<SeoConfig, 'jsonLd' | 'canonical'>> = {
  '/': {
    title: 'Brave Bold Living & Foundation | Where Faith Meets Fearlessness',
    description:
      'Brave Bold Living & Foundation is a faith and wellness platform and 501(c)(3) nonprofit empowering people and families affected by Crohn’s, IBS, HS, and chronic illness to live boldly.',
    robots: DEFAULT_ROBOTS,
    type: 'website',
    image: DEFAULT_IMAGE,
    imageAlt: DEFAULT_IMAGE_ALT,
  },
  '/about': {
    title: 'About Chrislene Terilus & Brave Bold Living | Faith, Resilience & Chronic Illness Support',
    description:
      'Meet Chrislene Terilus and the story behind Brave Bold Living & Foundation, a faith-centered community supporting people living with Crohn’s, IBS, HS, and chronic illness.',
    robots: DEFAULT_ROBOTS,
    type: 'website',
    image: `${SITE_URL}/chrislene-speaking.jpg`,
    imageAlt: 'Chrislene Terilus speaking for Brave Bold Living',
  },
  '/blog': {
    title: 'Brave Bold Living Blog | Faith, Healing & Chronic Illness Encouragement',
    description:
      'Read Brave Bold Living articles on faith, fearlessness, chronic illness, Crohn’s, IBS, HS, motherhood, growth, and living boldly through hard seasons.',
    robots: DEFAULT_ROBOTS,
    type: 'website',
    image: DEFAULT_IMAGE,
    imageAlt: DEFAULT_IMAGE_ALT,
  },
  '/foundation': {
    title: 'The Brave Bold Foundation | Support for Crohn’s, IBS, HS & Chronic Illness',
    description:
      'Explore Brave Boxes™, Faith Over Flare™, Brave Steps Forward™, resources, and support for people and families facing Crohn’s disease, IBS, hidradenitis suppurativa, lupus, and chronic illness.',
    robots: DEFAULT_ROBOTS,
    type: 'website',
    image: DEFAULT_IMAGE,
    imageAlt: DEFAULT_IMAGE_ALT,
  },
  '/services': {
    title: 'Brave Bold Living Services | Events, Etiquette, CPR/BLS & Care Support',
    description:
      'Book Brave Bold Living services including event planning, modern etiquette coaching, CPR/BLS and bloodborne pathogens certification, and Mine2Yours concierge care support.',
    robots: DEFAULT_ROBOTS,
    type: 'website',
    image: DEFAULT_IMAGE,
    imageAlt: DEFAULT_IMAGE_ALT,
  },
  '/shop': {
    title: 'Brave Bold Living Shop | Faith-Inspired Gifts, Journals & Courage Gear',
    description:
      'Shop Brave Bold Living journals, apparel, blankets, pillows, bottles, and faith-inspired gifts created to encourage courage, healing, and fearless living.',
    robots: DEFAULT_ROBOTS,
    type: 'website',
    image: DEFAULT_IMAGE,
    imageAlt: DEFAULT_IMAGE_ALT,
  },
  '/events': {
    title: 'Brave Bold Living Events | Support Circles, Brave Boxes & Masterclasses',
    description:
      'Join Brave Bold Living events including Faith Over Flare™ support circles, Brave Boxes™ packing days, and leadership and poise masterclasses.',
    robots: DEFAULT_ROBOTS,
    type: 'website',
    image: DEFAULT_IMAGE,
    imageAlt: DEFAULT_IMAGE_ALT,
  },
  '/contact': {
    title: 'Contact Brave Bold Living & Foundation',
    description:
      'Contact Brave Bold Living & Foundation for speaking, partnerships, foundation support, Brave Boxes™, services, events, and media inquiries.',
    robots: DEFAULT_ROBOTS,
    type: 'website',
    image: DEFAULT_IMAGE,
    imageAlt: DEFAULT_IMAGE_ALT,
  },
};

export function getSeoForPath(pathname: string): SeoConfig {
  const path = normalizePath(pathname);
  const canonical = absoluteUrl(path);

  if (path.startsWith('/admin')) {
    const config: Omit<SeoConfig, 'jsonLd'> = {
      title: 'Admin | Brave Bold Living',
      description: 'Brave Bold Living administrative area.',
      canonical,
      robots: 'noindex, nofollow',
      type: 'website',
      image: DEFAULT_IMAGE,
      imageAlt: DEFAULT_IMAGE_ALT,
    };
    return { ...config, jsonLd: webPageJsonLd(config) };
  }

  if (path.startsWith('/blog/')) {
    const slug = decodeURIComponent(path.replace('/blog/', '').split('/')[0] || '');
    const post = INITIAL_BLOG_POSTS.find((item) => item.slug === slug);

    if (post) {
      const image = absoluteUrl(post.coverImage || DEFAULT_IMAGE);
      const config: Omit<SeoConfig, 'jsonLd'> = {
        title: `${post.title} | Brave Bold Living`,
        description: truncateDescription(post.excerpt),
        canonical,
        robots: DEFAULT_ROBOTS,
        type: 'article',
        image,
        imageAlt: post.title,
        publishedAt: post.publishedAt,
        section: post.category,
        tags: post.tags,
      };

      return {
        ...config,
        jsonLd: {
          '@context': 'https://schema.org',
          '@graph': [
            organization,
            website,
            {
              '@type': 'BlogPosting',
              '@id': `${canonical}#article`,
              headline: post.title,
              description: config.description,
              image,
              datePublished: post.publishedAt,
              dateModified: post.publishedAt,
              articleSection: post.category,
              keywords: post.tags.join(', '),
              author: {
                '@type': 'Person',
                name: post.author.name,
                jobTitle: post.author.role,
              },
              publisher: { '@id': `${SITE_URL}/#organization` },
              mainEntityOfPage: {
                '@type': 'WebPage',
                '@id': `${canonical}#webpage`,
              },
              inLanguage: 'en-US',
            },
            breadcrumb([
              { name: 'Home', path: '/' },
              { name: 'Blog', path: '/blog' },
              { name: post.title, path },
            ]),
          ],
        },
      };
    }

    const config: Omit<SeoConfig, 'jsonLd'> = {
      title: 'Article Not Found | Brave Bold Living',
      description: 'The Brave Bold Living article you requested could not be found.',
      canonical,
      robots: NOINDEX_ROBOTS,
      type: 'website',
      image: DEFAULT_IMAGE,
      imageAlt: DEFAULT_IMAGE_ALT,
    };
    return { ...config, jsonLd: webPageJsonLd(config) };
  }

  const matched = routeSeo[path];
  if (matched) {
    const config: Omit<SeoConfig, 'jsonLd'> = {
      ...matched,
      canonical,
    };
    const breadcrumbItems =
      path === '/'
        ? undefined
        : [
            { name: 'Home', path: '/' },
            { name: config.title.split('|')[0].trim(), path },
          ];
    return { ...config, jsonLd: webPageJsonLd(config, breadcrumbItems) };
  }

  const config: Omit<SeoConfig, 'jsonLd'> = {
    title: 'Page Not Found | Brave Bold Living',
    description: 'The Brave Bold Living page you requested could not be found. Explore the foundation, blog, services, events, shop, and contact pages.',
    canonical,
    robots: NOINDEX_ROBOTS,
    type: 'website',
    image: DEFAULT_IMAGE,
    imageAlt: DEFAULT_IMAGE_ALT,
  };
  return { ...config, jsonLd: webPageJsonLd(config) };
}
