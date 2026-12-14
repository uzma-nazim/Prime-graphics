// Website design service: portfolio projects, process and FAQs for /website-design.
// Portfolio facts come from the live client websites (checked December 2026).
import type { Faq } from '@/lib/schema';

export type WebProject = {
  id: string;
  name: string;
  url: string;
  domain: string;
  industry: string;
  summary: string;
  built: string[];
  tech: string[];
  /** Real screenshots of the live website (first one is the main preview). */
  shots: { src: string; width: number; height: number; alt: string }[];
  /** Colours and headline used to draw the browser preview (taken from the live site). */
  look: { bg: string; text: string; primary: string; accent: string; headingFont: string; dark: boolean; headline: string; sub: string; nav: string[]; cta: string };
};

export const webProjects: WebProject[] = [
  {
    id: '405-print-bar',
    name: '405 Print Bar',
    url: 'https://405printbar.com/',
    domain: '405printbar.com',
    industry: 'Branding, custom apparel and promotional products',
    summary:
      '405 Print Bar offers custom apparel, screen printing, embroidery, high-visibility apparel and marketing materials. We built a clean, light website that presents every service, shows products in an online catalogue and makes it easy to request a quote.',
    built: ['Service pages for apparel, screen printing, embroidery and marketing', 'Product catalogue with individual product pages', 'Blog for branding tips and news', 'Request-a-quote and contact pages'],
    tech: ['WordPress', 'Elementor', 'WooCommerce'],
    shots: [
      { src: '/assets/websites/405-print-bar-branding-website-home.jpg', width: 1600, height: 738, alt: '405 Print Bar website home page: Quality Branding & Marketing Solutions headline with polo shirt mockups' },
      { src: '/assets/websites/405-print-bar-website-services-section.jpg', width: 1600, height: 796, alt: '405 Print Bar website services section: custom apparel, branded hats, printing solutions and event branding' },
    ],
    look: { bg: '#F4F1EC', text: '#111111', primary: '#00AEEF', accent: '#FF5E62', headingFont: 'Georgia, "Playfair Display", serif', dark: false, headline: 'Quality Branding & Marketing Solutions – All in One Place', sub: 'Custom apparel, embroidery, marketing materials and brand kits with personalised service.', nav: ['Home', 'Services', 'Shop', 'Blog', 'Contact'], cta: 'Request quote' },
  },
  {
    id: '405-overhead',
    name: '405 Overhead',
    url: 'https://405overhead.com/',
    domain: '405overhead.com',
    industry: 'Residential and commercial garage doors, Central Oklahoma',
    summary:
      '405 Overhead installs, replaces and repairs residential and commercial garage doors and LiftMaster operators. We designed a bold, dark website with clear product categories, detailed opener pages, a product flipbook and a direct link to local financing.',
    built: ['Home page with residential, commercial and accessories categories', 'Product pages for LiftMaster openers with specs', 'Product flipbook for colours, designs and options', 'Financing link and contact page'],
    tech: ['WordPress', 'Elementor'],
    shots: [
      { src: '/assets/websites/405-overhead-garage-door-website-home.jpg', width: 1600, height: 765, alt: '405 Overhead website home page: Your Trusted Garage Door Experts headline over a garage door photo' },
    ],
    look: { bg: '#101010', text: '#FFFFFF', primary: '#BA0C2F', accent: '#FF3D24', headingFont: '"Arial Narrow", "Barlow Condensed", sans-serif', dark: true, headline: 'Your trusted garage door experts', sub: 'Residential and commercial garage doors, openers and repairs across Central Oklahoma.', nav: ['Home', 'Products', 'Financing', 'Contact'], cta: 'Explore products' },
  },
];

export const webServices = [
  { title: 'Website redesign', text: 'We rebuild an old or slow website with a modern look, clear pages and faster loading, and keep your existing content and rankings in mind.' },
  { title: 'New custom website', text: 'A website designed around your business: home, services, gallery or products, reviews, FAQs and a contact or quote form.' },
  { title: 'Online catalogue or shop', text: 'Show your products with photos, options and prices, or sell online with a WooCommerce shop.' },
  { title: 'Mobile-first design', text: 'Every page is designed for phones first, so customers can browse and contact you easily on any screen.' },
  { title: 'SEO-ready pages', text: 'Clean page titles, descriptions, headings, image alt text and a sitemap, so Google and AI assistants can understand your site.' },
  { title: 'Quote and contact forms', text: 'Simple forms that send enquiries straight to your email, so no lead gets lost.' },
];

export const webSteps = [
  { title: 'Tell us about your business', text: 'Share your services, the websites you like, your logo and any photos or text you already have.' },
  { title: 'Get a plan and design', text: 'We plan the pages and show you the design direction, and you tell us what to change.' },
  { title: 'We build your website', text: 'We build every page, add your content and photos, and test it on phones, tablets and computers.' },
  { title: 'Launch and support', text: 'We put the website live on your domain and make any final changes you need.' },
];

export const webFaqs: Faq[] = [
  { q: 'What kind of websites do you design?', a: 'We design websites for small businesses, print and embroidery shops, promotional product companies, trades and local services. That includes brand-new websites, redesigns of old websites, product catalogues and online shops, with pages for services, products, reviews, FAQs and quote requests.' },
  { q: 'Can you redesign my existing website?', a: 'Yes. We review your current website, keep the content and pages that work, and rebuild it with a modern design, clearer navigation and faster pages. We keep your important page addresses where possible, so you do not lose the Google rankings you already have.' },
  { q: 'How much does a website cost?', a: 'The price depends on the number of pages, the features you need (such as a shop, catalogue or booking form) and how much content we prepare for you. Tell us what you need through the quote form and we send a clear, free quote.' },
  { q: 'How long does it take to build a website?', a: 'The timeline depends on the size of the website and how quickly content and feedback are ready. We agree a schedule with you before we start, then keep you updated at every step until the website goes live.' },
  { q: 'Will my website work on mobile phones?', a: 'Yes. We design every page for phones first and test on phones, tablets and computers. Most visitors to small business websites use a phone, so buttons, forms and text are made easy to use on a small screen.' },
  { q: 'Is the website SEO-friendly?', a: 'Yes. Every page gets a clear title, description, headings and image alt text, and the website gets a sitemap, so search engines and AI assistants can read it. We can also write content around the keywords your customers search for.' },
];
