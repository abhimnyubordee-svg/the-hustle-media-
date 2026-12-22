export type PageRoute = 'home' | 'about' | 'services' | 'nfc-products' | 'contact';

export const BRAND = {
  name: 'THE HUSTLE MEDIA',
  shortName: 'THM',
  tagline: "DON'T FOLLOW TRENDS — WE CREATE THEM.",
  location: 'Kopargaon, Maharashtra, India',
  whatsappDisplay: '+91 77449 22728',
  whatsappRaw: '917744922728',
  whatsappBaseUrl: 'https://wa.me/917744922728',
  logoSrc: '/assets/aistudio/image_b2356e56.png',
} as const;

export const PAGE_META: Record<PageRoute, { title: string; description: string }> = {
  home: {
    title: 'THE HUSTLE MEDIA — Smart NFC Solutions & Creative Agency',
    description:
      "DON'T FOLLOW TRENDS — WE CREATE THEM. From smart NFC experiences to powerful digital marketing, we turn everyday businesses into unforgettable brands.",
  },
  about: {
    title: 'About Us — THE HUSTLE MEDIA',
    description:
      'We build brands that grow. Learn how THE HUSTLE MEDIA unites creative strategy, smart NFC technology, and digital marketing.',
  },
  services: {
    title: 'Services — THE HUSTLE MEDIA',
    description:
      'Smart NFC solutions, social media management, Meta Ads, Google Ads, website development, and creative branding by THE HUSTLE MEDIA.',
  },
  'nfc-products': {
    title: 'NFC Products — THE HUSTLE MEDIA',
    description:
      'Explore Google Review NFC Cards, Review Stands, Custom NFC Digital Business Cards, QR Digital Menus, and Custom NFC Solutions.',
  },
  contact: {
    title: 'Contact — THE HUSTLE MEDIA',
    description:
      'Start a conversation with THE HUSTLE MEDIA via WhatsApp. Based in Kopargaon, Maharashtra, India.',
  },
};

export interface NavItem {
  id: PageRoute;
  label: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'nfc-products', label: 'NFC Products' },
  { id: 'contact', label: 'Contact' },
];

export type NfcMockupVariant =
  | 'review-card'
  | 'review-stand'
  | 'business-card'
  | 'qr-menu'
  | 'custom-nfc';

export interface NfcProduct {
  id: string;
  index: string;
  title: string;
  shortTitle: string;
  category: string;
  serviceOption: string;
  summary: string;
  description: string;
  mockupVariant: NfcMockupVariant;
  featuredOnHome: boolean;
  howItWorks: { step: string; title: string; detail: string }[];
  benefits: string[];
  features: string[];
  customizationNote: string;
  whatsappMessage: string;
  supportsFlip: boolean;
}

export const NFC_PRODUCTS: NfcProduct[] = [
  {
    id: 'google-review-nfc-cards',
    index: '01',
    title: 'Google Review NFC Cards',
    shortTitle: 'Review NFC Card',
    category: 'Reputation Hardware',
    serviceOption: 'Google Review NFC Card',
    summary:
      'Pocket-sized matte PVC cards engineered so satisfied customers open your Google review page with a single phone tap or QR scan.',
    description:
      'Hand-finished PVC review cards designed around your brand identity. Every card pairs embedded NFC tap technology with a printed QR code backup, removing the friction of searching for your business name online.',
    mockupVariant: 'review-card',
    featuredOnHome: true,
    howItWorks: [
      {
        step: '01',
        title: 'Hand or Present the Card',
        detail: 'Offer the card at billing, checkout, or after service completion while the experience is fresh.',
      },
      {
        step: '02',
        title: 'Tap or Scan in Seconds',
        detail: 'Customers tap the back of their smartphone on the card or scan the rear QR backup code.',
      },
      {
        step: '03',
        title: 'Direct Review Page Opens',
        detail: 'Their phone immediately launches your exact Google review form — zero typing or searching required.',
      },
    ],
    benefits: [
      'Removes manual searching so more happy customers finish leaving a review',
      'Works effortlessly across NFC-enabled smartphones and standard cameras via QR',
      'Compact enough for reception desks, delivery teams, and staff lanyards',
      'Matches your brand visual identity rather than looking like a generic sticker',
    ],
    features: [
      'Premium matte-finish PVC construction',
      'Embedded contactless NFC chip linked to your Google Business review page',
      'Printed high-contrast QR code backup on the reverse side',
      'Custom business logo, colors, and typography layout',
      'No app installation required for customers',
    ],
    customizationNote:
      'Each card is tailored with your business logo, review link, and preferred surface tone during onboarding.',
    whatsappMessage:
      'Hello THE HUSTLE MEDIA, I would like to get a quote for Google Review NFC Cards for my business.',
    supportsFlip: true,
  },
  {
    id: 'google-review-nfc-stands',
    index: '02',
    title: 'Google Review NFC Stands',
    shortTitle: 'Review NFC Stand',
    category: 'Countertop Display',
    serviceOption: 'Google Review NFC Stand',
    summary:
      'Architectural smoked-acrylic tabletop stands built for reception desks, billing counters, and waiting lounges.',
    description:
      'A permanent, high-visibility review touchpoint for physical storefronts. Engineered with an angled acrylic display face, weighted matte base, embedded NFC antenna, and precision-printed QR backup tailored to your business.',
    mockupVariant: 'review-stand',
    featuredOnHome: true,
    howItWorks: [
      {
        step: '01',
        title: 'Place at High-Intent Counters',
        detail: 'Position the stand near your reception desk, cafe counter, salon station, or billing point.',
      },
      {
        step: '02',
        title: 'Effortless Customer Prompt',
        detail: 'The angled face and crisp call-to-action invite customers to tap or scan without awkward reminders.',
      },
      {
        step: '03',
        title: 'Instant Review Link Launch',
        detail: 'Opens your Google review submission screen straight in the customer browser.',
      },
    ],
    benefits: [
      'Turns your checkout counter into a passive, consistent review invitation',
      'Freestanding weighted design resists tipping during daily foot traffic',
      'Clean smoked-acrylic silhouette elevates luxury interiors and modern retail',
      'Dual NFC + QR compatibility ensures every visitor can participate',
    ],
    features: [
      'Precision-angled smoked acrylic countertop display',
      'Dual-mode NFC tap zone plus high-readability QR code',
      'Custom business-specific branding and call-to-action graphic',
      'Sturdy dark display base suited for desks and counters',
      'Wipe-clean surface designed for hospitality and retail environments',
    ],
    customizationNote:
      'Branding, layout orientation, and link destination are customized specifically for each storefront location.',
    whatsappMessage:
      'Hello THE HUSTLE MEDIA, I would like to get a quote for Google Review NFC Stands for my storefront.',
    supportsFlip: false,
  },
  {
    id: 'custom-nfc-digital-business-cards',
    index: '03',
    title: 'Custom NFC Digital Business Cards',
    shortTitle: 'Digital Business Card',
    category: 'Smart Networking',
    serviceOption: 'Custom NFC Digital Business Card',
    summary:
      'One signature card that replaces stacks of paper cards by opening your interactive digital profile on tap.',
    description:
      'Designed for founders, consultants, and sales teams who care about first impressions. A single tap reveals a mobile-ready digital profile housing contact details, social channels, WhatsApp chat, and website links.',
    mockupVariant: 'business-card',
    featuredOnHome: true,
    howItWorks: [
      {
        step: '01',
        title: 'Tap Against Any Phone',
        detail: 'Present your custom card during meetings, exhibitions, or client visits and tap the top edge of their device.',
      },
      {
        step: '02',
        title: 'Open Your Branded Profile',
        detail: 'A sleek mobile profile opens directly in the browser with no app download required.',
      },
      {
        step: '03',
        title: 'Save Contact or Connect',
        detail: 'Connections immediately save your details or jump to WhatsApp, Instagram, LinkedIn, or your website.',
      },
    ],
    benefits: [
      'Creates a memorable, technology-forward first impression at every meeting',
      'Eliminates constantly reprinting paper cards when numbers or roles change',
      'Brings phone, WhatsApp, website, and social links into one clean screen',
      'Supports direct contact saving so leads do not lose your number',
    ],
    features: [
      'Custom-branded matte or brushed-finish NFC card',
      'Tailored digital profile page matched to your brand aesthetic',
      'Direct links for phone, WhatsApp, website, and social platforms',
      'One-tap contact card saving and QR code backup for older phones',
      'Built for individual founders or coordinated team rollouts',
    ],
    customizationNote:
      'Your card artwork and digital profile structure are customized with your preferred links, bio, and visual identity.',
    whatsappMessage:
      'Hello THE HUSTLE MEDIA, I would like to get a quote for Custom NFC Digital Business Cards.',
    supportsFlip: true,
  },
  {
    id: 'qr-digital-menu',
    index: '04',
    title: 'QR Digital Menu',
    shortTitle: 'QR Digital Menu',
    category: 'Hospitality Experience',
    serviceOption: 'QR Digital Menu',
    summary:
      'Mobile-first digital menus accessed via sleek tabletop QR plaques with clean categories, imagery, and pricing.',
    description:
      'Give cafes, restaurants, lounges, and bakeries a crisp digital ordering guide that loads rapidly on every smartphone. Organize dishes across intuitive categories with clear product presentation and effortless QR scanning.',
    mockupVariant: 'qr-menu',
    featuredOnHome: true,
    howItWorks: [
      {
        step: '01',
        title: 'Scan at the Table',
        detail: 'Guests scan your branded tabletop QR plaque using their native smartphone camera.',
      },
      {
        step: '02',
        title: 'Browse Structured Categories',
        detail: 'Food and beverage items appear in clean, thumb-friendly sections with imagery and pricing.',
      },
      {
        step: '03',
        title: 'Update Without Reprinting',
        detail: 'Adjust dishes, seasonal specials, or pricing digitally without replacing printed booklets.',
      },
    ],
    benefits: [
      'Clean, fast mobile browsing experience tailored for guests on any smartphone',
      'Eliminates worn, outdated, or reprinted paper menu books',
      'Highlights signature food and beverage categories clearly',
      'Pairs seamlessly with branded table stands or stickers',
    ],
    features: [
      'Custom-designed mobile-friendly menu interface',
      'Structured food, beverage, and specials categories',
      'Product imagery layout with crisp price presentation',
      'Branded high-contrast QR code display artwork',
      'No app download required for guests',
    ],
    customizationNote:
      'Menu structure, categories, photography slots, and branding are tailored to your restaurant or cafe identity.',
    whatsappMessage:
      'Hello THE HUSTLE MEDIA, I would like to get a quote for a QR Digital Menu for my hospitality business.',
    supportsFlip: false,
  },
  {
    id: 'custom-nfc-solutions',
    index: '05',
    title: 'Custom NFC Solutions',
    shortTitle: 'Custom NFC',
    category: 'Bespoke Integrations',
    serviceOption: 'Other',
    summary:
      'Purpose-built NFC touchpoints and smart link redirection workflows tailored to how your business operates.',
    description:
      'Beyond standard cards and stands, we engineer custom NFC experiences for retail displays, events, studios, and hospitality venues. Map physical touchpoints to custom destinations, lead forms, booking portals, or brand microsites.',
    mockupVariant: 'custom-nfc',
    featuredOnHome: false,
    howItWorks: [
      {
        step: '01',
        title: 'Map Your Customer Journey',
        detail: 'Share the physical moment you want to convert — a product shelf, event desk, table, or package insert.',
      },
      {
        step: '02',
        title: 'Configure Hardware & Links',
        detail: 'We pair the right branded NFC format with custom link redirection and destination UX.',
      },
      {
        step: '03',
        title: 'Deploy & Connect',
        detail: 'Launch smart physical-to-digital touchpoints that guide customers smoothly to the next action.',
      },
    ],
    benefits: [
      'Adapts contactless technology to your exact business workflow',
      'Supports direct link redirection without forcing customers to search',
      'Unifies physical packaging, displays, or events with digital destinations',
      'Custom aesthetic finish aligned seamlessly with your brand',
    ],
    features: [
      'Enquiry-based hardware format and branding specification',
      'Custom URL redirection and digital destination pairing',
      'QR code fallback option across physical formats',
      'Suitable for retail counters, events, packaging, and showrooms',
      'End-to-end consultation and setup guidance',
    ],
    customizationNote:
      'Every custom NFC project starts with a brief consultation to define form factor, link flow, and brand design.',
    whatsappMessage:
      'Hello THE HUSTLE MEDIA, I would like to discuss a Custom NFC Solution for my business.',
    supportsFlip: false,
  },
];

export type ServiceVisualVariant =
  | 'nfc'
  | 'social'
  | 'meta-ads'
  | 'google-ads'
  | 'website'
  | 'branding';

export interface AgencyService {
  id: string;
  index: string;
  title: string;
  shortTitle: string;
  category: string;
  serviceOption: string;
  summary: string;
  description: string;
  benefits: string[];
  visualVariant: ServiceVisualVariant;
  featured?: boolean;
  whatsappMessage: string;
}

export const AGENCY_SERVICES: AgencyService[] = [
  {
    id: 'nfc-smart-solutions',
    index: '01',
    title: 'NFC Smart Solutions',
    shortTitle: 'NFC Smart Solutions',
    category: 'Primary Specialty',
    serviceOption: 'Google Review NFC Card',
    summary:
      'Physical-to-digital customer touchpoints engineered for reviews, networking, digital menus, and custom links.',
    description:
      'Our signature offering combines luxury hardware presentation with frictionless contactless technology. From Google Review NFC Cards and acrylic countertop stands to Custom NFC Digital Business Cards, QR Digital Menus, and bespoke NFC solutions, we help businesses convert real-world interactions instantly.',
    benefits: [
      'Instant phone-tap and QR backup compatibility across devices',
      'Custom-branded hardware crafted to elevate physical counters and meetings',
      'Removes manual searching so customers land on the exact destination',
      'Unified setup consultation from artwork design to live link routing',
    ],
    visualVariant: 'nfc',
    featured: true,
    whatsappMessage:
      'Hello THE HUSTLE MEDIA, I am interested in your NFC Smart Solutions. Please share more details.',
  },
  {
    id: 'social-media-management',
    index: '02',
    title: 'Social Media Management',
    shortTitle: 'Social Media',
    category: 'Content & Presence',
    serviceOption: 'Social Media Management',
    summary:
      'Consistent visual direction, content planning, and brand storytelling built to keep your audience engaged.',
    description:
      'We shape your social presence so every grid post, reel concept, and caption speaks in one unmistakable voice. Rather than chasing disposable trends, we craft intentional content calendars that strengthen brand recognition and customer trust.',
    benefits: [
      'Cohesive visual identity across your social channels',
      'Structured content calendars aligned with real business goals',
      'Creative direction for static visuals, carousels, and short-form video',
      'Clear, consistent brand communication that turns viewers into enquiries',
    ],
    visualVariant: 'social',
    whatsappMessage:
      'Hello THE HUSTLE MEDIA, I would like to enquire about Social Media Management for my brand.',
  },
  {
    id: 'meta-ads-management',
    index: '03',
    title: 'Meta Ads Management',
    shortTitle: 'Meta Ads',
    category: 'Paid Social',
    serviceOption: 'Meta Ads',
    summary:
      'Targeted Instagram and Facebook campaigns combining sharp creative direction with disciplined audience strategy.',
    description:
      'Turn attention into enquiries with structured Meta advertising across Facebook and Instagram. We pair scroll-stopping creative concepts with focused audience targeting, campaign organization, and ongoing optimization toward meaningful business actions.',
    benefits: [
      'Campaign architecture built around leads, WhatsApp messages, or awareness',
      'Creative testing focused on clarity, relevance, and brand quality',
      'Disciplined audience targeting tailored to your local or regional market',
      'Regular monitoring to refine active ad sets and messaging',
    ],
    visualVariant: 'meta-ads',
    whatsappMessage:
      'Hello THE HUSTLE MEDIA, I would like to enquire about Meta Ads Management.',
  },
  {
    id: 'google-ads-management',
    index: '04',
    title: 'Google Ads Management',
    shortTitle: 'Google Ads',
    category: 'Paid Search',
    serviceOption: 'Google Ads',
    summary:
      'Intent-driven search campaigns engineered to put your business in front of active buyers at the right moment.',
    description:
      'Capture high-intent demand when customers are actively searching for what you offer. We plan focused keyword structures, write direct ad copy, align landing destinations, and refine campaigns for clearer lead quality.',
    benefits: [
      'Reaches prospects actively searching for your products or services',
      'Structured keyword and location targeting focused on relevant intent',
      'Direct, action-oriented ad copy matched to customer queries',
      'Ongoing budget and bid discipline aligned to campaign objectives',
    ],
    visualVariant: 'google-ads',
    whatsappMessage:
      'Hello THE HUSTLE MEDIA, I would like to enquire about Google Ads Management.',
  },
  {
    id: 'website-development',
    index: '05',
    title: 'Website Development',
    shortTitle: 'Web Development',
    category: 'Digital Platforms',
    serviceOption: 'Website Development',
    summary:
      'Custom, responsive, fast-loading websites crafted to establish authority and guide visitors to enquire.',
    description:
      'Your website is your flagship digital space. We design and engineer responsive websites built around sharp visual hierarchy, mobile usability, smooth interaction, and clear conversion paths — never cookie-cutter templates.',
    benefits: [
      'Custom visual architecture aligned tightly with your brand identity',
      'Fully responsive experience across mobile phones, tablets, and desktops',
      'Clean navigation, clear calls-to-action, and direct WhatsApp pathways',
      'Performance-conscious engineering for fast, smooth loading',
    ],
    visualVariant: 'website',
    whatsappMessage:
      'Hello THE HUSTLE MEDIA, I would like to enquire about Website Development.',
  },
  {
    id: 'branding-creative-strategy',
    index: '06',
    title: 'Branding & Creative Strategy',
    shortTitle: 'Branding & Strategy',
    category: 'Identity & Direction',
    serviceOption: 'Branding',
    summary:
      'Distinctive visual identities, messaging foundations, and creative direction built to stand apart.',
    description:
      'We define how your brand looks, sounds, and feels across every physical and digital touchpoint. From cohesive color systems and typography guidelines to positioning and launch direction, we help businesses build recognizable presence.',
    benefits: [
      'Clear brand positioning and messaging foundations',
      'Cohesive visual system covering color, typography, and layout principles',
      'Consistent presentation across digital channels and physical NFC assets',
      'Creative direction rooted in distinction rather than short-lived templates',
    ],
    visualVariant: 'branding',
    whatsappMessage:
      'Hello THE HUSTLE MEDIA, I would like to enquire about Branding & Creative Strategy.',
  },
];

export const CONTACT_SERVICE_OPTIONS = [
  'Google Review NFC Card',
  'Google Review NFC Stand',
  'Custom NFC Digital Business Card',
  'QR Digital Menu',
  'Social Media Management',
  'Meta Ads',
  'Google Ads',
  'Website Development',
  'Branding',
  'Other',
] as const;

export type ContactServiceOption = (typeof CONTACT_SERVICE_OPTIONS)[number];

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message.trim());
  return `${BRAND.whatsappBaseUrl}?text=${encoded}`;
}

export interface ContactSubmissionData {
  fullName: string;
  businessName: string;
  phone: string;
  email: string;
  service: string;
  message: string;
}

export function formatContactWhatsAppMessage(data: ContactSubmissionData): string {
  return [
    'Hello THE HUSTLE MEDIA,',
    '',
    'I would like to submit a new enquiry:',
    `• Full Name: ${data.fullName.trim()}`,
    `• Business Name: ${data.businessName.trim()}`,
    `• Phone Number: ${data.phone.trim()}`,
    `• Email Address: ${data.email.trim()}`,
    `• Service Interested In: ${data.service}`,
    '',
    'Message:',
    data.message.trim(),
  ].join('\n');
}
