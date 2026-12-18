import { useEffect } from 'react';
import { BUSINESS_CONFIG } from '@/src/config/business';

interface PageSeoProps {
  title: string;
  description: string;
  path: string;
}

/**
 * Sets per-route document title, meta description, OpenGraph metadata,
 * canonical URL, and BeautySalon JSON-LD structured data.
 */
export function PageSeo({ title, description, path }: PageSeoProps) {
  useEffect(() => {
    const fullTitle = title.includes(BUSINESS_CONFIG.officialName)
      ? title
      : `${title} — ${BUSINESS_CONFIG.officialName}`;

    document.title = fullTitle;

    const setMeta = (selector: string, attr: 'name' | 'property', key: string, value: string) => {
      let el = document.querySelector<HTMLMetaElement>(selector);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attr, key);
        document.head.appendChild(el);
      }
      el.setAttribute('content', value);
    };

    setMeta('meta[name="description"]', 'name', 'description', description);
    setMeta('meta[property="og:title"]', 'property', 'og:title', fullTitle);
    setMeta('meta[property="og:description"]', 'property', 'og:description', description);
    setMeta('meta[name="twitter:title"]', 'name', 'twitter:title', fullTitle);
    setMeta('meta[name="twitter:description"]', 'name', 'twitter:description', description);

    const canonicalUrl = `${window.location.origin}${path}`;
    setMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);

    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalUrl);

    // Structured data without fabricating physical addresses or phone numbers
    const ldId = 'gee-palace-spa-jsonld';
    let script = document.getElementById(ldId) as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement('script');
      script.id = ldId;
      script.type = 'application/ld+json';
      document.head.appendChild(script);
    }

    const schema: Record<string, unknown> = {
      '@context': 'https://schema.org',
      '@type': 'BeautySalon',
      name: BUSINESS_CONFIG.officialName,
      description,
      url: canonicalUrl,
    };

    if (BUSINESS_CONFIG.phone.isConfigured) {
      schema.telephone = BUSINESS_CONFIG.phone.display;
    }
    if (BUSINESS_CONFIG.email.isConfigured) {
      schema.email = BUSINESS_CONFIG.email.address;
    }
    if (BUSINESS_CONFIG.location.isConfigured) {
      schema.address = {
        '@type': 'PostalAddress',
        streetAddress: BUSINESS_CONFIG.location.streetAddress,
        addressLocality: BUSINESS_CONFIG.location.cityAndRegion,
        addressCountry: 'KE',
      };
    }
    if (BUSINESS_CONFIG.openingHoursConfigured) {
      schema.openingHoursSpecification = [
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
          opens: '09:00',
          closes: '22:00',
        },
      ];
    }

    script.textContent = JSON.stringify(schema);
  }, [title, description, path]);

  return null;
}
