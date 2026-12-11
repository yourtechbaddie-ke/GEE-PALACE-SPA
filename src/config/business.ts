/**
 * GEE PALACE SPA — Centralized Business Configuration
 *
 * IMPORTANT: Official business name is strictly "GEE PALACE SPA".
 * Update all pending client fields below before launch. No placeholder phone
 * numbers, addresses, or social URLs are fabricated.
 */

export interface SocialLinkItem {
  id: 'instagram' | 'tiktok' | 'facebook';
  label: string;
  handle: string;
  url: string;
  isConfigured: boolean;
}

export interface BusinessConfig {
  officialName: 'GEE PALACE SPA';
  tagline: string;
  countryContext: string;
  phone: {
    display: string;
    telHref: string;
    isConfigured: boolean;
  };
  whatsapp: {
    /** Digits only in international format without '+', e.g. '254712345678' */
    numberDigits: string;
    display: string;
    isConfigured: boolean;
  };
  email: {
    address: string;
    isConfigured: boolean;
  };
  location: {
    streetAddress: string;
    cityAndRegion: string;
    landmarkNotes: string;
    googleMapsEmbedUrl: string;
    googleMapsDirectionsUrl: string;
    isConfigured: boolean;
  };
  openingHours: Array<{
    days: string;
    hours: string;
  }>;
  openingHoursConfigured: boolean;
  socials: SocialLinkItem[];
}

export const BUSINESS_CONFIG: BusinessConfig = {
  officialName: 'GEE PALACE SPA',
  tagline: 'Confidence Starts Here',
  countryContext: 'Kenya',

  phone: {
    display: '+254701657066',
    telHref: 'tel:+254701657066',
    isConfigured: true,
  },

  whatsapp: {
    numberDigits: '254701657066',
    display: '+254701657066',
    isConfigured: true,
  },

  email: {
    address: 'gizzelzilpa37@gmail.com',
    isConfigured: true,
  },

  location: {
    streetAddress: 'Tani Park, Katani',
    cityAndRegion: 'Katani, Kenya',
    landmarkNotes: 'Located at Tani Park, Katani.',
    googleMapsEmbedUrl: 'https://maps.google.com/maps?q=Tani%20Park%2C%20Katani&t=&z=15&ie=UTF8&iwloc=&output=embed',
    googleMapsDirectionsUrl: 'https://www.google.com/maps/search/?api=1&query=Tani%20Park%2C%20Katani',
    isConfigured: true,
  },

  openingHours: [
    { days: 'Monday – Friday', hours: 'Hours pending client confirmation' },
    { days: 'Saturday', hours: 'Hours pending client confirmation' },
    { days: 'Sunday & Public Holidays', hours: 'Hours pending client confirmation' },
  ],
  openingHoursConfigured: false,

  socials: [
    {
      id: 'instagram',
      label: 'Instagram',
      handle: '@geepalacespa',
      url: 'https://www.instagram.com/geepalacespa/',
      isConfigured: true,
    },
    {
      id: 'tiktok',
      label: 'TikTok',
      handle: '@the.gee.palace',
      url: 'https://www.tiktok.com/@the.gee.palace',
      isConfigured: true,
    },
    {
      id: 'facebook',
      label: 'Facebook',
      handle: 'Gee Palace Spa',
      url: 'https://www.facebook.com/search/top?q=Gee%20Palace%20Spa',
      isConfigured: true,
    },
  ],
};

/**
 * Generates an official WhatsApp Click-to-Chat URL containing the structured
 * GEE PALACE SPA appointment request payload.
 */
export function buildWhatsAppBookingUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  if (BUSINESS_CONFIG.whatsapp.numberDigits) {
    return `https://wa.me/${BUSINESS_CONFIG.whatsapp.numberDigits}?text=${encoded}`;
  }
  return `https://wa.me/?text=${encoded}`;
}
