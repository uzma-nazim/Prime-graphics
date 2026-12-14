// ─────────────────────────────────────────────────────────────────────────────
// SINGLE SOURCE OF TRUTH for business facts.
// Every page, the JSON-LD (structured data), llms.txt and the footer read from
// this file. Change a fact here and it changes everywhere on the site.
// Rule: only real facts. Never add star ratings, awards or invented numbers.
// ─────────────────────────────────────────────────────────────────────────────

export const SITE_URL = 'https://www.theprimegraphics.com';

/** Date shown as "last updated" for the static pages and used in the sitemap. Change when you edit pages. */
export const SITE_UPDATED = '2026-11-12';

export const business = {
  name: 'Prime Graphics',
  alternateNames: ['Prime Graphics & Embroidery Services', 'Prime Graphics Digitizing'],
  /** One-sentence description. Keep it identical everywhere (site, social profiles, directories). */
  description:
    'Prime Graphics makes custom patches (embroidered, PVC, genuine leather, chenille and sublimation) for brands, teams, clubs and businesses in the UK, USA and worldwide, and provides embroidery digitizing, vector art conversion, graphic design, laser engraving designs and website design.',
  email: 'teamsupport@theprimegraphics.com',
  /** Where quote / contact form requests are delivered (can be overridden with QUOTE_TO_EMAIL). */
  formEmail: 'teamsupport@theprimegraphics.com',
  phone: '+44 7429 915781',
  phoneHref: 'tel:+447429915781',
  address: {
    street: '5 Carlisle St, Soho',
    city: 'London',
    postalCode: 'W1D 3BJ',
    country: 'GB',
    countryName: 'United Kingdom',
  },
  logo: '/assets/logo.png',
  paypalUrl: 'https://paypal.me/Paymentlink524?country.x=GB&locale.x=en_GB',
  /** Social profiles shown on the site and used as "sameAs" in structured data. */
  social: [
    { name: 'Pinterest', url: 'https://www.pinterest.com/Theprimegraphicspatches/' },
    { name: 'Facebook', url: 'https://www.facebook.com/profile.php?id=100083557743100' },
    { name: 'Instagram', url: 'https://www.instagram.com/prime_graphics269' },
  ],
  areaServed: ['United Kingdom', 'United States', 'Canada', 'Australia', 'Ireland', 'Worldwide'],
  /** The only business number shown on the site (confirmed by the owner). */
  projectsCompleted: '1000+',
  googleAnalyticsId: 'G-N2BRKLFGR9',
  googleSiteVerification: 'e7B3G4vpyzjJI0hGemBMZoE0GcKs3oL5gZ1PJWGZH1o',
};

/** The five patch categories. `id` is the anchor on /embroidery-patch. */
export const patchTypes = [
  { id: 'embroidered-patches', short: 'Embroidered', name: 'Custom Embroidered Patches', formValue: 'Embroidered patches' },
  { id: 'pvc-patches', short: 'PVC', name: 'Custom PVC Patches', formValue: 'PVC (rubber) patches' },
  { id: 'leather-patches', short: 'Leather', name: 'Custom Leather Patches', formValue: 'Genuine leather patches' },
  { id: 'chenille-patches', short: 'Chenille', name: 'Custom Chenille Patches', formValue: 'Chenille patches' },
  { id: 'sublimation-patches', short: 'Sublimation', name: 'Custom Sublimation Patches', formValue: 'Sublimation (printed) patches' },
] as const;

export type PatchTypeId = (typeof patchTypes)[number]['id'];

export const backings = ['Iron-on', 'Sew-on', 'Velcro (hook and loop)', 'Adhesive (peel and stick)'] as const;

/** Digital services. Prices in USD exactly as on the current site. */
export const packages = [
  { id: 'left-chest', name: 'Left Chest & Hat Embroidery Digitizing', short: 'Left chest & hat digitizing', min: 9, max: 12, page: '/embroidery-digitizing' },
  { id: 'jacket-back', name: 'Jacket Back Embroidery Digitizing', short: 'Jacket back digitizing', min: 12, max: 50, page: '/embroidery-digitizing' },
  { id: 'raster-to-vector', name: 'Raster to Vector Conversion', short: 'Raster to vector', min: 9, max: 12, page: '/vector-art-services' },
  { id: 'digital-vector', name: 'Digital Vector Art', short: 'Digital vector art', min: 14, max: 50, page: '/vector-art-services' },
] as const;

export const digitizingFormats = ['EMB', 'DST', 'PDF', 'BMP / JPG', 'Other formats on request (PES, EXP, JEF, VP3 and more)'];
export const vectorFormats = ['AI', 'EPS', 'SVG', 'PDF', 'PNG'];

export const turnaround = {
  standard: '4 hours',
  rush: '2 hours',
  note: 'for digitizing and vector files',
};

/** Shared wording so every page says the same thing about patch quantity and timing. */
export const patchTimingSentence =
  'The minimum quantity and production time depend on the patch type, size and quantity, and we confirm both in your free quote.';

export const payments = 'PayPal, plus debit and credit cards through PayPal';

export const freeTrial =
  'Your first simple digitizing or vector order can be a free trial, so you can check our quality and turnaround before you pay.';
