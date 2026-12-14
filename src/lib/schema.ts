// JSON-LD (structured data) builders. Google and AI assistants read these to understand the business.
// Validate any change at https://search.google.com/test/rich-results and https://validator.schema.org
// Rules: FAQPage only on pages that SHOW those exact questions; no Review/AggregateRating schema.
import { SITE_URL, business, packages } from './site';
import { absoluteUrl } from './seo';

const BUSINESS_ID = `${SITE_URL}/#business`;
const WEBSITE_ID = `${SITE_URL}/#website`;

/** Reference to the business that also carries name + logo, so validators never see an empty publisher. */
const publisherRef = () => ({
  '@type': 'Organization',
  '@id': BUSINESS_ID,
  name: business.name,
  logo: { '@type': 'ImageObject', url: `${SITE_URL}${business.logo}` },
});

export type Faq = { q: string; a: string };
export type Crumb = { name: string; path: string };

export function organizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    '@id': BUSINESS_ID,
    name: business.name,
    alternateName: business.alternateNames,
    url: SITE_URL,
    logo: { '@type': 'ImageObject', url: `${SITE_URL}${business.logo}`, width: 200, height: 200 },
    image: `${SITE_URL}/og/prime-graphics-custom-patches.jpg`,
    description: business.description,
    email: business.email,
    telephone: business.phone,
    priceRange: '$9 - $50',
    currenciesAccepted: 'USD, GBP',
    paymentAccepted: 'PayPal, Credit Card, Debit Card',
    address: {
      '@type': 'PostalAddress',
      streetAddress: business.address.street,
      addressLocality: business.address.city,
      postalCode: business.address.postalCode,
      addressCountry: business.address.country,
    },
    areaServed: business.areaServed.map((name) => (name === 'Worldwide' ? { '@type': 'Place', name } : { '@type': 'Country', name })),
    sameAs: business.social.map((s) => s.url),
    knowsAbout: [
      'Custom patches', 'Custom embroidered patches', 'Custom PVC patches', 'Custom leather patches',
      'Custom chenille patches', 'Custom sublimation patches', 'Iron-on patches', 'Velcro patches',
      'Embroidery digitizing', 'Vector art conversion', 'Graphic design', 'Logo design', 'T-shirt design', 'Laser engraving designs', 'Website design',
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Custom patches, embroidery digitizing and vector art',
      itemListElement: packages.map((p) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: p.name, url: absoluteUrl(p.page) },
        priceSpecification: { '@type': 'PriceSpecification', minPrice: p.min, maxPrice: p.max, priceCurrency: 'USD' },
      })),
    },
  };
}

export function websiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: SITE_URL,
    name: business.name,
    description: business.description,
    publisher: publisherRef(),
    inLanguage: 'en-GB',
  };
}

export function breadcrumbSchema(items: Crumb[]) {
  const all = [{ name: 'Home', path: '/' }, ...items];
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: all.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: absoluteUrl(c.path) })),
  };
}

export function serviceSchema(s: {
  name: string;
  description: string;
  path: string; // may include #anchor
  serviceType: string;
  image?: string;
  minPrice?: number;
  maxPrice?: number;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${absoluteUrl(s.path)}${s.path.includes('#') ? '' : '#service'}`,
    name: s.name,
    serviceType: s.serviceType,
    description: s.description,
    url: absoluteUrl(s.path),
    ...(s.image ? { image: absoluteUrl(s.image) } : {}),
    provider: publisherRef(),
    areaServed: { '@type': 'Place', name: 'Worldwide' },
    ...(s.minPrice !== undefined
      ? {
          offers: {
            '@type': 'Offer',
            priceSpecification: { '@type': 'PriceSpecification', minPrice: s.minPrice, maxPrice: s.maxPrice, priceCurrency: 'USD' },
          },
        }
      : {}),
  };
}

export function faqSchema(faqs: Faq[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };
}

export function videoSchema(v: { name: string; description: string; contentUrl: string; thumbnailUrl: string; uploadDate: string; duration: string }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    name: v.name,
    description: v.description,
    contentUrl: absoluteUrl(v.contentUrl),
    thumbnailUrl: [absoluteUrl(v.thumbnailUrl)],
    uploadDate: v.uploadDate,
    duration: v.duration,
    publisher: publisherRef(),
  };
}

export function blogPostingSchema(p: {
  title: string;
  description: string;
  path: string;
  image: string;
  datePublished: string;
  dateModified: string;
  author: string;
  keyword: string;
  category: string;
  wordCount: number;
  takeaways?: string[];
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: p.title,
    description: p.description,
    mainEntityOfPage: { '@type': 'WebPage', '@id': absoluteUrl(p.path) },
    url: absoluteUrl(p.path),
    image: [absoluteUrl(p.image)],
    datePublished: p.datePublished,
    dateModified: p.dateModified,
    author: { '@type': 'Organization', name: p.author, url: `${SITE_URL}/about` },
    publisher: publisherRef(),
    keywords: p.keyword,
    articleSection: p.category,
    wordCount: p.wordCount,
    inLanguage: 'en-GB',
    ...(p.takeaways?.length ? { abstract: p.takeaways.join(' ') } : {}),
    speakable: { '@type': 'SpeakableSpecification', cssSelector: ['h1', '#key-takeaways + ul'] },
  };
}
