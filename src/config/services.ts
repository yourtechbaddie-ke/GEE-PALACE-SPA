/**
 * GEE PALACE SPA — Official Service Catalogue & Kenyan Shilling (Ksh.) Rate Card
 */

import { MEDIA_ASSETS } from './assets';

export type ServiceCategoryGroup =
  | 'Waxing'
  | 'Nail Services'
  | 'Nail Extras'
  | 'Spa & Care Services'
  | 'Hair, Lashes & Brows';

export type ServiceCategory = 'All' | ServiceCategoryGroup;

export interface ServiceSubOption {
  name: string;
  priceDisplay: string;
  imageSrc?: string;
  imageAlt?: string;
}

export interface SpaService {
  id: string;
  name: string;
  category: ServiceCategoryGroup;
  priceDisplay: string;
  durationDisplay?: string;
  shortTagline?: string;
  description?: string;
  subOptions?: ServiceSubOption[];
  imageSrc: string;
  imageAlt: string;
  imagePositionClass?: string;
  featuredOnHome?: boolean;
}

export interface CategoryMeta {
  title: ServiceCategoryGroup;
  subtitle: string;
  note: string;
  imageSrc: string;
  imageAlt: string;
  imagePositionClass?: string;
}

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  'All',
  'Waxing',
  'Nail Services',
  'Nail Extras',
  'Spa & Care Services',
  'Hair, Lashes & Brows',
];

export const CATEGORY_METADATA: Record<ServiceCategoryGroup, CategoryMeta> = {
  Waxing: {
    title: 'Waxing',
    subtitle: 'Smooth, gentle hair-removal treatments tailored for every area.',
    note: 'silky smooth',
    imageSrc: MEDIA_ASSETS.waxingBotanical.src,
    imageAlt: MEDIA_ASSETS.waxingBotanical.alt,
    imagePositionClass: MEDIA_ASSETS.waxingBotanical.imagePositionClass,
  },
  'Nail Services': {
    title: 'Nail Services',
    subtitle: 'Gel polish, builder gel, gum gel, acrylic poly, nail artistry & pedicures.',
    note: 'floral bloom',
    imageSrc: MEDIA_ASSETS.nailsBuilderFloral.src,
    imageAlt: MEDIA_ASSETS.nailsBuilderFloral.alt,
    imagePositionClass: MEDIA_ASSETS.nailsBuilderFloral.imagePositionClass,
  },
  'Nail Extras': {
    title: 'Nail Extras',
    subtitle: 'Safe removals, individual nail repairs, and quick polish refreshes.',
    note: 'studio care',
    imageSrc: MEDIA_ASSETS.nailPolishChange.src,
    imageAlt: MEDIA_ASSETS.nailPolishChange.alt,
    imagePositionClass: MEDIA_ASSETS.nailPolishChange.imagePositionClass,
  },
  'Spa & Care Services': {
    title: 'Spa & Care Services',
    subtitle: 'Hotstone therapy, restorative massages, body scrubs, and glowing facial rituals.',
    note: 'pure serenity',
    imageSrc: MEDIA_ASSETS.spaHotstoneBlack.src,
    imageAlt: MEDIA_ASSETS.spaHotstoneBlack.alt,
    imagePositionClass: MEDIA_ASSETS.spaHotstoneBlack.imagePositionClass,
  },
  'Hair, Lashes & Brows': {
    title: 'Hair, Lashes & Brows',
    subtitle: 'Lash installation, brow shaping, braiding, sisterlocks, and dreadlocks.',
    note: 'crown & gaze',
    imageSrc: MEDIA_ASSETS.braidingUpdo.src,
    imageAlt: MEDIA_ASSETS.braidingUpdo.alt,
    imagePositionClass: MEDIA_ASSETS.braidingUpdo.imagePositionClass,
  },
};

export const SPA_SERVICES: SpaService[] = [
  // =========================================================================
  // WAXING
  // =========================================================================
  {
    id: 'wax-full-body',
    name: 'Full Body Waxing',
    category: 'Waxing',
    priceDisplay: 'Ksh. 3,000',
    shortTagline: 'Head-to-toe satin smoothness with gentle botanical wax',
    imageSrc: MEDIA_ASSETS.waxingFullBody.src,
    imageAlt: MEDIA_ASSETS.waxingFullBody.alt,
    imagePositionClass: MEDIA_ASSETS.waxingFullBody.imagePositionClass,
  },
  {
    id: 'wax-manzillian',
    name: 'Manzillian',
    category: 'Waxing',
    priceDisplay: 'Ksh. 1,000',
    shortTagline: 'Discreet, hygienic warm-wax grooming care',
    imageSrc: MEDIA_ASSETS.waxingBotanical.src,
    imageAlt: MEDIA_ASSETS.waxingBotanical.alt,
    imagePositionClass: MEDIA_ASSETS.waxingBotanical.imagePositionClass,
  },
  {
    id: 'wax-chest',
    name: 'Chest Waxing',
    category: 'Waxing',
    priceDisplay: 'Ksh. 600–1,000',
    shortTagline: 'Clean chest hair removal with soothing post-wax oil',
    imageSrc: MEDIA_ASSETS.waxingChestGlow.src,
    imageAlt: MEDIA_ASSETS.waxingChestGlow.alt,
    imagePositionClass: MEDIA_ASSETS.waxingChestGlow.imagePositionClass,
  },
  {
    id: 'wax-beard',
    name: 'Beard Waxing',
    category: 'Waxing',
    priceDisplay: 'Ksh. 350',
    shortTagline: 'Sharp cheek and neck hair shaping',
    imageSrc: MEDIA_ASSETS.waxingBeardMan.src,
    imageAlt: MEDIA_ASSETS.waxingBeardMan.alt,
    imagePositionClass: MEDIA_ASSETS.waxingBeardMan.imagePositionClass,
  },
  {
    id: 'wax-underarm',
    name: 'Underarm Waxing',
    category: 'Waxing',
    priceDisplay: 'Ksh. 500',
    shortTagline: 'Even-toned, stubble-free underarms',
    imageSrc: MEDIA_ASSETS.waxingUnderarm.src,
    imageAlt: MEDIA_ASSETS.waxingUnderarm.alt,
    imagePositionClass: MEDIA_ASSETS.waxingUnderarm.imagePositionClass,
  },
  {
    id: 'wax-jawline',
    name: 'Jawline Waxing',
    category: 'Waxing',
    priceDisplay: 'Ksh. 250',
    shortTagline: 'Smooth, defined lower-face finish',
    imageSrc: MEDIA_ASSETS.waxingJawlineSkin.src,
    imageAlt: MEDIA_ASSETS.waxingJawlineSkin.alt,
    imagePositionClass: MEDIA_ASSETS.waxingJawlineSkin.imagePositionClass,
  },
  {
    id: 'wax-mustache',
    name: 'Mustache Waxing',
    category: 'Waxing',
    priceDisplay: 'Ksh. 200',
    shortTagline: 'Quick, gentle upper-lip waxing',
    imageSrc: MEDIA_ASSETS.glamDuo.src,
    imageAlt: MEDIA_ASSETS.glamDuo.alt,
    imagePositionClass: MEDIA_ASSETS.glamDuo.imagePositionClass,
  },
  {
    id: 'wax-hands',
    name: 'Hands Waxing',
    category: 'Waxing',
    priceDisplay: 'Ksh. 500',
    shortTagline: 'Silky smooth arms, wrists, and hands',
    imageSrc: MEDIA_ASSETS.waxingHandsLegs.src,
    imageAlt: MEDIA_ASSETS.waxingHandsLegs.alt,
    imagePositionClass: MEDIA_ASSETS.waxingHandsLegs.imagePositionClass,
  },
  {
    id: 'wax-legs',
    name: 'Legs Waxing',
    category: 'Waxing',
    priceDisplay: 'Ksh. 800',
    shortTagline: 'Touchably smooth legs finished with calming oil',
    imageSrc: MEDIA_ASSETS.waxingLegsGlow.src,
    imageAlt: MEDIA_ASSETS.waxingLegsGlow.alt,
    imagePositionClass: MEDIA_ASSETS.waxingLegsGlow.imagePositionClass,
  },
  {
    id: 'wax-brazillian',
    name: 'Brazillian',
    category: 'Waxing',
    priceDisplay: 'Ksh. 1,000',
    shortTagline: 'Thorough, gentle warm-wax care for lasting smoothness',
    imageSrc: MEDIA_ASSETS.waxingBotanical.src,
    imageAlt: MEDIA_ASSETS.waxingBotanical.alt,
    imagePositionClass: MEDIA_ASSETS.waxingBotanical.imagePositionClass,
  },
  {
    id: 'wax-bikini',
    name: 'Bikini',
    category: 'Waxing',
    priceDisplay: 'Ksh. 500',
    shortTagline: 'Clean bikini-line tidy with soothing aftercare',
    imageSrc: MEDIA_ASSETS.friendsFrenchNailsOverhead.src,
    imageAlt: MEDIA_ASSETS.friendsFrenchNailsOverhead.alt,
    imagePositionClass: MEDIA_ASSETS.friendsFrenchNailsOverhead.imagePositionClass,
  },

  // =========================================================================
  // NAIL SERVICES
  // =========================================================================
  {
    id: 'nails-plain-gel',
    name: 'Plain Gel Application',
    category: 'Nail Services',
    priceDisplay: 'Ksh. 300',
    shortTagline: 'High-shine single-shade gel polish manicure',
    imageSrc: MEDIA_ASSETS.nailStudioCare.src,
    imageAlt: MEDIA_ASSETS.nailStudioCare.alt,
    imagePositionClass: MEDIA_ASSETS.nailStudioCare.imagePositionClass,
  },
  {
    id: 'nails-tips-gel',
    name: 'Tips and Gel Application',
    category: 'Nail Services',
    priceDisplay: 'Ksh. 500',
    shortTagline: 'Custom nail art, chrome French & ombre tip add-ons',
    subOptions: [
      {
        name: 'French tips',
        priceDisplay: 'Ksh. 300',
        imageSrc: MEDIA_ASSETS.nailsBlushFrench.src,
        imageAlt: MEDIA_ASSETS.nailsBlushFrench.alt,
      },
      {
        name: 'Chrome French',
        priceDisplay: 'Ksh. 400',
        imageSrc: MEDIA_ASSETS.nailsWhiteGold.src,
        imageAlt: MEDIA_ASSETS.nailsWhiteGold.alt,
      },
      {
        name: 'Ombre tips',
        priceDisplay: 'Ksh. 300',
        imageSrc: MEDIA_ASSETS.nailsAcrylicBurgundy.src,
        imageAlt: MEDIA_ASSETS.nailsAcrylicBurgundy.alt,
      },
      {
        name: 'Arts (per nail)',
        priceDisplay: 'Ksh. 50',
        imageSrc: MEDIA_ASSETS.nailsAzalea.src,
        imageAlt: MEDIA_ASSETS.nailsAzalea.alt,
      },
    ],
    imageSrc: MEDIA_ASSETS.nailsWhiteGold.src,
    imageAlt: MEDIA_ASSETS.nailsWhiteGold.alt,
    imagePositionClass: MEDIA_ASSETS.nailsWhiteGold.imagePositionClass,
  },
  {
    id: 'nails-builder-gel',
    name: 'Builder gel',
    category: 'Nail Services',
    priceDisplay: 'Ksh. 1,000',
    shortTagline: 'Structured builder gel overlay with luminous sheer finish',
    description:
      'Strengthening builder gel sculpted for a sleek, chip-resistant natural shape — shown in sheer blush with delicate petal and gold outline artistry.',
    imageSrc: MEDIA_ASSETS.nailsBuilderFloral.src,
    imageAlt: MEDIA_ASSETS.nailsBuilderFloral.alt,
    imagePositionClass: MEDIA_ASSETS.nailsBuilderFloral.imagePositionClass,
    featuredOnHome: true,
  },
  {
    id: 'nails-tips-builder-gel',
    name: 'Tips and builder gel',
    category: 'Nail Services',
    priceDisplay: 'Ksh. 1,500',
    shortTagline: 'Added length reinforced with structured builder gel',
    imageSrc: MEDIA_ASSETS.nailsBlushFrench.src,
    imageAlt: MEDIA_ASSETS.nailsBlushFrench.alt,
    imagePositionClass: MEDIA_ASSETS.nailsBlushFrench.imagePositionClass,
  },
  {
    id: 'nails-gum-gel',
    name: 'Gum gel',
    category: 'Nail Services',
    priceDisplay: 'Ksh. 1,500',
    shortTagline: 'Lightweight, durable gum gel sculpting & coquette detailing',
    imageSrc: MEDIA_ASSETS.nailsGumGelBow.src,
    imageAlt: MEDIA_ASSETS.nailsGumGelBow.alt,
    imagePositionClass: MEDIA_ASSETS.nailsGumGelBow.imagePositionClass,
  },
  {
    id: 'nails-gum-gel-extensions',
    name: 'Gum gel extensions',
    category: 'Nail Services',
    priceDisplay: 'Ksh. 2,000',
    shortTagline: 'Statement sculpted extensions ready for custom 3D florals',
    imageSrc: MEDIA_ASSETS.nailsAzalea.src,
    imageAlt: MEDIA_ASSETS.nailsAzalea.alt,
    imagePositionClass: MEDIA_ASSETS.nailsAzalea.imagePositionClass,
  },
  {
    id: 'nails-acrylic-poly',
    name: 'Acrylic poly',
    category: 'Nail Services',
    priceDisplay: 'Ksh. 2,800',
    shortTagline: 'Long-wear sculpted acrylic poly in glossy shades & glitter',
    imageSrc: MEDIA_ASSETS.nailsAcrylicBurgundy.src,
    imageAlt: MEDIA_ASSETS.nailsAcrylicBurgundy.alt,
    imagePositionClass: MEDIA_ASSETS.nailsAcrylicBurgundy.imagePositionClass,
  },
  {
    id: 'nails-full-pedicure-gel',
    name: 'Full pedicure and gel application',
    category: 'Nail Services',
    priceDisplay: 'Ksh. 800',
    shortTagline: 'Warm foot spa care, exfoliation, cuticle tidy & glossy gel',
    imageSrc: MEDIA_ASSETS.pedicureRoses.src,
    imageAlt: MEDIA_ASSETS.pedicureRoses.alt,
    imagePositionClass: MEDIA_ASSETS.pedicureRoses.imagePositionClass,
  },
  {
    id: 'nails-mini-pedicure',
    name: 'Mini pedicure',
    category: 'Nail Services',
    priceDisplay: 'Ksh. 500',
    shortTagline: 'Express tidy, crisp French or glossy polish refresh',
    imageSrc: MEDIA_ASSETS.pedicureFrenchMini.src,
    imageAlt: MEDIA_ASSETS.pedicureFrenchMini.alt,
    imagePositionClass: MEDIA_ASSETS.pedicureFrenchMini.imagePositionClass,
  },

  // =========================================================================
  // NAIL EXTRAS
  // =========================================================================
  {
    id: 'extra-gel-removal',
    name: 'Gel removal',
    category: 'Nail Extras',
    priceDisplay: 'Ksh. 200',
    shortTagline: 'Gentle soak-off that protects your natural nail bed',
    imageSrc: MEDIA_ASSETS.nailToolsRemoval.src,
    imageAlt: MEDIA_ASSETS.nailToolsRemoval.alt,
    imagePositionClass: MEDIA_ASSETS.nailToolsRemoval.imagePositionClass,
  },
  {
    id: 'extra-acrylic-removal',
    name: 'Acrylic removal',
    category: 'Nail Extras',
    priceDisplay: 'Ksh. 300',
    shortTagline: 'Careful studio removal & nourishing cuticle conditioning',
    imageSrc: MEDIA_ASSETS.nailStudioCare.src,
    imageAlt: MEDIA_ASSETS.nailStudioCare.alt,
    imagePositionClass: MEDIA_ASSETS.nailStudioCare.imagePositionClass,
  },
  {
    id: 'extra-tip-repair',
    name: 'Tip repair (per nail)',
    category: 'Nail Extras',
    priceDisplay: 'Ksh. 50',
    shortTagline: 'Seamless single-nail tip replacement & color match',
    imageSrc: MEDIA_ASSETS.sunlitEditorialNails.src,
    imageAlt: MEDIA_ASSETS.sunlitEditorialNails.alt,
    imagePositionClass: MEDIA_ASSETS.sunlitEditorialNails.imagePositionClass,
  },
  {
    id: 'extra-acrylic-repair',
    name: 'Acrylic repair (per nail)',
    category: 'Nail Extras',
    priceDisplay: 'Ksh. 100',
    shortTagline: 'Restore strength, apex & shine to any chipped nail',
    imageSrc: MEDIA_ASSETS.nailsBlackStiletto.src,
    imageAlt: MEDIA_ASSETS.nailsBlackStiletto.alt,
    imagePositionClass: MEDIA_ASSETS.nailsBlackStiletto.imagePositionClass,
  },
  {
    id: 'extra-polish-change',
    name: 'Polish change',
    category: 'Nail Extras',
    priceDisplay: 'Ksh. 300',
    shortTagline: 'Clean buff, shape & fresh high-gloss color coat',
    imageSrc: MEDIA_ASSETS.nailPolishChange.src,
    imageAlt: MEDIA_ASSETS.nailPolishChange.alt,
    imagePositionClass: MEDIA_ASSETS.nailPolishChange.imagePositionClass,
  },

  // =========================================================================
  // SPA & CARE SERVICES
  // =========================================================================
  {
    id: 'spa-extreme-hotstone',
    name: 'Extreme hotstone massage',
    category: 'Spa & Care Services',
    priceDisplay: 'Ksh. 3,000',
    shortTagline: 'Warm volcanic black stone therapy along deep tension points',
    description:
      'Heated smooth volcanic black stones placed and glided along the back and shoulders to melt away deep muscle tension and restore total calm.',
    imageSrc: MEDIA_ASSETS.spaHotstoneBlack.src,
    imageAlt: MEDIA_ASSETS.spaHotstoneBlack.alt,
    imagePositionClass: MEDIA_ASSETS.spaHotstoneBlack.imagePositionClass,
    featuredOnHome: true,
  },
  {
    id: 'spa-full-body-massage',
    name: 'Full body massage',
    category: 'Spa & Care Services',
    priceDisplay: 'Ksh. 2,500',
    shortTagline: 'Warm botanical oils & flowing restorative strokes',
    imageSrc: MEDIA_ASSETS.spaMassageOil.src,
    imageAlt: MEDIA_ASSETS.spaMassageOil.alt,
    imagePositionClass: MEDIA_ASSETS.spaMassageOil.imagePositionClass,
  },
  {
    id: 'spa-full-body-scrub',
    name: 'Full body scrub',
    category: 'Spa & Care Services',
    priceDisplay: 'Ksh. 2,800',
    shortTagline: 'Exfoliating polish & illuminating oil hydration',
    imageSrc: MEDIA_ASSETS.spaBodyScrubOil.src,
    imageAlt: MEDIA_ASSETS.spaBodyScrubOil.alt,
    imagePositionClass: MEDIA_ASSETS.spaBodyScrubOil.imagePositionClass,
  },
  {
    id: 'spa-full-facial-treat',
    name: 'Full facial treat',
    category: 'Spa & Care Services',
    priceDisplay: 'Ksh. 1,000',
    shortTagline: 'Deep cleanse, steam & luminous skin finish',
    description:
      'A rejuvenating full facial treat crafted to cleanse, hydrate, and reveal a dewy, confident GEE PALACE SPA radiance.',
    imageSrc: MEDIA_ASSETS.facialGlow.src,
    imageAlt: MEDIA_ASSETS.facialGlow.alt,
    imagePositionClass: MEDIA_ASSETS.facialGlow.imagePositionClass,
    featuredOnHome: true,
  },
  {
    id: 'spa-mini-body-massage',
    name: 'Mini body massage',
    category: 'Spa & Care Services',
    priceDisplay: 'Ksh. 1,300',
    shortTagline: 'Focused upper-body & neck relaxation',
    imageSrc: MEDIA_ASSETS.spaTherapist.src,
    imageAlt: MEDIA_ASSETS.spaTherapist.alt,
    imagePositionClass: MEDIA_ASSETS.spaTherapist.imagePositionClass,
  },
  {
    id: 'spa-mini-body-scrub',
    name: 'Mini body scrub',
    category: 'Spa & Care Services',
    priceDisplay: 'Ksh. 1,800',
    shortTagline: 'Targeted radiance polish & golden botanical oil',
    imageSrc: MEDIA_ASSETS.spaGoldenOilDrop.src,
    imageAlt: MEDIA_ASSETS.spaGoldenOilDrop.alt,
    imagePositionClass: MEDIA_ASSETS.spaGoldenOilDrop.imagePositionClass,
  },
  {
    id: 'spa-back-massage',
    name: 'Back massage',
    category: 'Spa & Care Services',
    priceDisplay: 'Ksh. 500',
    shortTagline: 'Candlelit back & shoulder knot release',
    imageSrc: MEDIA_ASSETS.spaCandleMassage.src,
    imageAlt: MEDIA_ASSETS.spaCandleMassage.alt,
    imagePositionClass: MEDIA_ASSETS.spaCandleMassage.imagePositionClass,
  },
  {
    id: 'spa-limb-hands',
    name: 'Limb massage (Hands)',
    category: 'Spa & Care Services',
    priceDisplay: 'Ksh. 400',
    shortTagline: 'Soothing palm, finger & forearm acupressure',
    imageSrc: MEDIA_ASSETS.spaLimbHandsMassage.src,
    imageAlt: MEDIA_ASSETS.spaLimbHandsMassage.alt,
    imagePositionClass: MEDIA_ASSETS.spaLimbHandsMassage.imagePositionClass,
  },
  {
    id: 'spa-limb-legs',
    name: 'Limb massage (Legs)',
    category: 'Spa & Care Services',
    priceDisplay: 'Ksh. 700',
    shortTagline: 'Relieves tired calves, ankles & feet',
    imageSrc: MEDIA_ASSETS.spaLimbLegsMassage.src,
    imageAlt: MEDIA_ASSETS.spaLimbLegsMassage.alt,
    imagePositionClass: MEDIA_ASSETS.spaLimbLegsMassage.imagePositionClass,
  },
  {
    id: 'spa-facial-scrub',
    name: 'Facial scrub',
    category: 'Spa & Care Services',
    priceDisplay: 'Ksh. 400',
    shortTagline: 'Gentle exfoliation for smoother, brighter skin',
    imageSrc: MEDIA_ASSETS.facialScrubPrep.src,
    imageAlt: MEDIA_ASSETS.facialScrubPrep.alt,
    imagePositionClass: MEDIA_ASSETS.facialScrubPrep.imagePositionClass,
  },

  // =========================================================================
  // HAIR, LASHES & BROWS (OTHER SERVICES)
  // =========================================================================
  {
    id: 'other-lash-installation',
    name: 'Lash installation',
    category: 'Hair, Lashes & Brows',
    priceDisplay: 'Ksh. 800',
    shortTagline: 'Custom-mapped fluttery volume & classic lash sets',
    imageSrc: MEDIA_ASSETS.lashExtensions.src,
    imageAlt: MEDIA_ASSETS.lashExtensions.alt,
    imagePositionClass: MEDIA_ASSETS.lashExtensions.imagePositionClass,
  },
  {
    id: 'other-brow-shaping',
    name: 'Brow shaping',
    category: 'Hair, Lashes & Brows',
    priceDisplay: 'Ksh. 200',
    shortTagline: 'Clean, flattering brow arch tailored to your face',
    imageSrc: MEDIA_ASSETS.browLashClose.src,
    imageAlt: MEDIA_ASSETS.browLashClose.alt,
    imagePositionClass: MEDIA_ASSETS.browLashClose.imagePositionClass,
  },
  {
    id: 'other-braiding',
    name: 'Braiding',
    category: 'Hair, Lashes & Brows',
    priceDisplay: 'Ksh. 1,500',
    shortTagline: 'Neat cornrows, boho knotless, stitch braids & kids styles',
    imageSrc: MEDIA_ASSETS.braidingUpdo.src,
    imageAlt: MEDIA_ASSETS.braidingUpdo.alt,
    imagePositionClass: MEDIA_ASSETS.braidingUpdo.imagePositionClass,
  },
  {
    id: 'other-sisterlock-retouch',
    name: 'Sisterlock retouch',
    category: 'Hair, Lashes & Brows',
    priceDisplay: 'Ksh. 2,500',
    shortTagline: 'Crisp, uniform interlocking maintenance for sleek volume',
    imageSrc: MEDIA_ASSETS.sisterlocksBob.src,
    imageAlt: MEDIA_ASSETS.sisterlocksBob.alt,
    imagePositionClass: MEDIA_ASSETS.sisterlocksBob.imagePositionClass,
  },
  {
    id: 'other-sisterlock-installation',
    name: 'Sisterlock installation',
    category: 'Hair, Lashes & Brows',
    priceDisplay: 'Ksh. 10,000',
    shortTagline: 'Precision micro-grid parting & full installation',
    imageSrc: MEDIA_ASSETS.sisterlocksInstall.src,
    imageAlt: MEDIA_ASSETS.sisterlocksInstall.alt,
    imagePositionClass: MEDIA_ASSETS.sisterlocksInstall.imagePositionClass,
  },
  {
    id: 'other-dreadlock-retouch',
    name: 'Dreadlock retouch',
    category: 'Hair, Lashes & Brows',
    priceDisplay: 'Ksh. 1,000',
    shortTagline: 'Fresh root retwist, neat parting & two-strand styling',
    imageSrc: MEDIA_ASSETS.dreadlockRetouch.src,
    imageAlt: MEDIA_ASSETS.dreadlockRetouch.alt,
    imagePositionClass: MEDIA_ASSETS.dreadlockRetouch.imagePositionClass,
  },
  {
    id: 'other-dreadlock-installation',
    name: 'Dreadlock installation',
    category: 'Hair, Lashes & Brows',
    priceDisplay: 'Ksh. 3,500–7,000',
    shortTagline: 'Custom-parted starter locs crafted for clean growth',
    imageSrc: MEDIA_ASSETS.dreadlockInstall.src,
    imageAlt: MEDIA_ASSETS.dreadlockInstall.alt,
    imagePositionClass: MEDIA_ASSETS.dreadlockInstall.imagePositionClass,
  },
];
