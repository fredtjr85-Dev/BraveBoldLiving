import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { getSeoForPath, SITE_NAME } from '../../seo/siteSeo';

function upsertMeta(attribute: 'name' | 'property', key: string, content: string) {
  let element = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
}

function removeMeta(attribute: 'name' | 'property', key: string) {
  document.head.querySelector(`meta[${attribute}="${key}"]`)?.remove();
}

function upsertCanonical(href: string) {
  let element = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!element) {
    element = document.createElement('link');
    element.setAttribute('rel', 'canonical');
    document.head.appendChild(element);
  }
  element.setAttribute('href', href);
}

function upsertJsonLd(jsonLd: Record<string, unknown>) {
  let element = document.getElementById('brave-bold-seo-jsonld') as HTMLScriptElement | null;
  if (!element) {
    element = document.createElement('script');
    element.id = 'brave-bold-seo-jsonld';
    element.type = 'application/ld+json';
    document.head.appendChild(element);
  }
  element.textContent = JSON.stringify(jsonLd);
}

export const RouteSeo: React.FC = () => {
  const location = useLocation();

  useEffect(() => {
    const seo = getSeoForPath(location.pathname);

    document.title = seo.title;
    upsertMeta('name', 'description', seo.description);
    upsertMeta('name', 'robots', seo.robots);
    upsertMeta('name', 'author', SITE_NAME);
    upsertCanonical(seo.canonical);

    upsertMeta('property', 'og:type', seo.type);
    upsertMeta('property', 'og:site_name', SITE_NAME);
    upsertMeta('property', 'og:title', seo.title);
    upsertMeta('property', 'og:description', seo.description);
    upsertMeta('property', 'og:url', seo.canonical);
    upsertMeta('property', 'og:image', seo.image);
    upsertMeta('property', 'og:image:alt', seo.imageAlt);

    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', seo.title);
    upsertMeta('name', 'twitter:description', seo.description);
    upsertMeta('name', 'twitter:image', seo.image);
    upsertMeta('name', 'twitter:image:alt', seo.imageAlt);

    if (seo.type === 'article') {
      if (seo.publishedAt) upsertMeta('property', 'article:published_time', seo.publishedAt);
      if (seo.section) upsertMeta('property', 'article:section', seo.section);
      if (seo.tags?.length) upsertMeta('property', 'article:tag', seo.tags.join(', '));
      upsertMeta('property', 'article:author', 'Chrislene Terilus');
    } else {
      removeMeta('property', 'article:published_time');
      removeMeta('property', 'article:section');
      removeMeta('property', 'article:tag');
      removeMeta('property', 'article:author');
    }

    upsertJsonLd(seo.jsonLd);
  }, [location.pathname]);

  return null;
};
