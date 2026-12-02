/**
 * ============================================================================
 * CENTRALIZED WEBSITE CONFIGURATION
 * ============================================================================
 * Edit this file to customize all text, photographer details, logos, contact
 * information, social links, services, testimonials, and image paths.
 *
 * Image folders inside /public/images/:
 *   - /images/hero/       -> Hero background image
 *   - /images/about/      -> About section portrait photograph
 *   - /images/portfolio/  -> Portfolio collection cover photographs
 *   - /images/gallery/    -> Individual photos inside each collection gallery
 *   - /images/featured/   -> Featured editorial frames
 *   - /images/services/   -> Service card photographs
 *   - /images/instagram/  -> Instagram preview tiles
 * ============================================================================
 */

export interface NavLinkItem {
  label: string;
  href: string;
}

export interface GalleryPhoto {
  src: string;
  alt: string;
  caption?: string;
}

export type PortfolioCategory = 'wedding' | 'mehndi' | 'outfit' | 'makeup' | 'sungeet';

export interface PortfolioCollection {
  id: string;
  category: PortfolioCategory;
  categoryLabel: string;
  title: string;
  coverImage: string;
  coverAlt: string;
  reviewAuthor: string;
  reviewText: string;
  gallery: GalleryPhoto[];
}

export interface FeaturedFrame {
  id: string;
  image: string;
  alt: string;
  caption: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  ctaLabel: string;
  ctaHref: string;
}

export interface ReasonItem {
  number: string;
  title: string;
  description: string;
}

export interface VideoTestimonial {
  id: string;
  heading: string;
  couple: string;
  caption: string;
  /** Optional YouTube video ID (e.g. "dQw4w9WgXcQ"). Leave empty to show thumbnail preview. */
  youtubeId?: string;
  /** Fallback / poster image displayed before playback or when youtubeId is empty */
  thumbnailImage: string;
  thumbnailAlt: string;
  /** Optional local MP4 video shown instead of a YouTube embed. */
  videoSrc?: string;
}

export interface InstagramPost {
  id: string;
  image: string;
  alt: string;
  href: string;
}

export interface SocialLinkItem {
  label: string;
  handle: string;
  href: string;
}

const WHATSAPP_NUMBER = '919881561654';
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}`;

export const siteConfig = {
  brand: {
    /** Display name split into normal + italic surname/wordmark */
    nameFirst: 'The',
    nameItalic: 'Wedding Affairs',
    studioName: 'The Wedding Affairs',
    /** Optional custom logo image URL (e.g. "/images/logo.jpg"). Leave empty to use typography logo. */
    logoUrl: '',
    logoAlt: 'The Wedding Affairs Logo',
  },

  preloader: {
    enabled: true,
    tagline: 'Wedding Stories',
  },

  navigation: {
    links: [
      { label: 'Home', href: '#home' },
      { label: 'About', href: '#about' },
      { label: 'Portfolio', href: '#portfolio' },
      { label: 'Services', href: '#services' },
      { label: 'Contact', href: '#contact' },
    ] as NavLinkItem[],
    cta: {
      label: 'Book a Session',
      href: WHATSAPP_URL,
    },
  },

  hero: {
    eyebrow: 'Wedding Photography & Films · The Wedding Affairs',
    titleRegular: 'Every Love Story',
    titleItalic: 'Deserves to Be Remembered.',
    description:
      'Wedding photography and cinematic films that preserve genuine emotions, joyful celebrations and timeless memories.',
    primaryCta: {
      label: 'Explore Portfolio',
      href: '#portfolio',
    },
    secondaryCta: {
      label: 'Book a Session',
      href: WHATSAPP_URL,
    },
    image: '/images/New/_S_S8168.JPEG',
    imageAlt: 'Bride and groom smiling amidst falling flower petals during wedding ceremony',
    scrollTarget: '#about',
  },

  about: {
    eyebrow: 'About The Wedding Affairs',
    titleRegular: 'Every wedding is a',
    titleItalic: 'beautiful story.',
    paragraphs: [
      'We are The Wedding Affairs, a passionate wedding photography and filmmaking team creating honest, emotional and beautifully crafted memories.',
      'With experience across weddings and pre-wedding celebrations, our journey is built on storytelling, creativity and capturing genuine emotions.',
      'Every wedding is filled with unforgettable moments, traditions and love. We capture every detail with creativity and care, turning precious moments into timeless memories.',
    ],
    image: '/images/New/wedding/IMG_7354.JPG.jpeg',
    imageAlt: 'Couple captured during a beautiful wedding celebration',
    stats: [
      { value: '10', label: 'Creative professionals' },
      { value: '6+', label: 'Years in weddings' },
      { value: '300+', label: 'Weddings & pre-wedding shoots' },
    ],
    cta: {
      label: 'Let’s get to know each other →',
      href: WHATSAPP_URL,
    },
  },

  portfolio: {
    eyebrow: 'Recent weddings we captured',
    titleRegular: 'Selected',
    titleItalic: 'work',
    subtitle: 'Real connections, thoughtful details and the moments in between.',
    tabs: [
      { id: 'wedding' as PortfolioCategory, label: 'Wedding' },
      { id: 'mehndi' as PortfolioCategory, label: 'Mehndi' },
      { id: 'outfit' as PortfolioCategory, label: 'Outfit' },
      { id: 'makeup' as PortfolioCategory, label: 'Makeup' },
      { id: 'sungeet' as PortfolioCategory, label: 'Sungeet' },
    ],
    bottomCta: {
      label: 'Explore Photography Services',
      href: '#services',
    },
    collections: [
      {
        id: 'wed-1',
        category: 'wedding',
        categoryLabel: 'Wedding',
        title: 'Wedding Collection',
        coverImage: '/images/New/wedding/IMG_7354.JPG.jpeg',
        coverAlt: 'Wedding portrait',
        gallery: [
          { src: '/images/New/wedding/IMG_7354.JPG.jpeg', alt: 'Wedding portrait' },
          { src: '/images/New/wedding/060A1976.jpg', alt: 'Wedding celebration portrait' },
          { src: '/images/New/wedding/060A5950.jpg', alt: 'Wedding ceremony portrait' },
          { src: '/images/New/wedding/060A8853.jpg', alt: 'Wedding celebration frame' },
          { src: '/images/New/wedding/060A9201.jpg', alt: 'Wedding candid moment' },
          { src: '/images/New/wedding/060A9456.jpg', alt: 'Wedding family portrait' },
          { src: '/images/New/wedding/060A9510.jpg', alt: 'Wedding ceremony moment' },
          { src: '/images/New/wedding/IMG_20251218231632589.JPG', alt: 'Wedding celebration moment' },
          { src: '/images/New/wedding/IMG_20251218231632596.JPG', alt: 'Wedding ceremony frame' },
          { src: '/images/New/wedding/WhatsApp Image 2026-11-27 at 12.37.21 AM.jpeg', alt: 'Wedding ceremony portrait' },
          { src: '/images/New/wedding/WhatsApp Image 2026-11-27 at 12.37.30 AM.jpeg', alt: 'Wedding celebration frame' },
          { src: '/images/New/wedding/WhatsApp Image 2026-11-27 at 12.37.37 AM.jpeg', alt: 'Wedding candid moment' },
          { src: '/images/New/wedding/WhatsApp Image 2026-11-27 at 12.37.45 AM.jpeg', alt: 'Wedding couple portrait' },
          { src: '/images/New/wedding/WhatsApp Image 2026-11-27 at 12.38.08 AM.jpeg', alt: 'Wedding ritual portrait' },
          { src: '/images/New/wedding/WhatsApp Image 2026-11-27 at 12.38.31 AM.jpeg', alt: 'Wedding family moment' },
          { src: '/images/New/wedding/WhatsApp Image 2026-11-27 at 12.38.48 AM.jpeg', alt: 'Wedding ceremony detail' },
          { src: '/images/New/wedding/WhatsApp Image 2026-11-27 at 12.39.00 AM.jpeg', alt: 'Wedding celebration portrait' },
          { src: '/images/New/wedding/WhatsApp Image 2026-11-27 at 12.44.51 AM.jpeg', alt: 'Wedding evening portrait' },
          { src: '/images/New/wedding/WhatsApp Image 2026-11-27 at 12.46.34 AM.jpeg', alt: 'Wedding reception portrait' },
          { src: '/images/New/wedding/WhatsApp Image 2026-11-27 at 12.46.57 AM.jpeg', alt: 'Wedding final portrait' },
        ],
      },
      {
        id: 'mh-1',
        category: 'mehndi',
        categoryLabel: 'Mehndi',
        title: 'Mehndi Collection',
        coverImage: '/images/New/mehndi/IMG_6619.JPG.jpeg',
        coverAlt: 'Mehndi ceremony portrait',
        gallery: [
          { src: '/images/New/mehndi/IMG_6619.JPG.jpeg', alt: 'Mehndi celebration portrait' },
          { src: '/images/New/mehndi/IMG_6623.JPG.jpeg', alt: 'Mehndi ceremony detail' },
          { src: '/images/New/mehndi/IMG_6625.JPG.jpeg', alt: 'Mehndi celebration' },
          { src: '/images/New/mehndi/IMG_6632.JPG.jpeg', alt: 'Mehndi portrait' },
          { src: '/images/New/mehndi/IMG_6634.JPG.jpeg', alt: 'Mehndi ceremony frame' },
          { src: '/images/New/mehndi/IMG_6635.JPG.jpeg', alt: 'Mehndi evening portrait' },
          { src: '/images/New/mehndi/9R6A5669.JPG', alt: 'Mehndi celebration moment' },
          { src: '/images/New/mehndi/IMG_20251218231632590.JPG', alt: 'Mehndi ceremony portrait' },
          { src: '/images/New/mehndi/IMG_20251218231632593.JPG', alt: 'Mehndi candid portrait' },
          { src: '/images/New/mehndi/TSH_7348.jpg', alt: 'Mehndi wedding detail' },
        ],
      },
      {
        id: 'out-1',
        category: 'outfit',
        categoryLabel: 'Outfit',
        title: 'Outfit Collection',
        coverImage: '/images/New/outfit/060A8740.jpg',
        coverAlt: 'Bridal outfit portrait',
        gallery: [
          { src: '/images/New/outfit/060A8740.jpg', alt: 'Bridal outfit portrait' },
          { src: '/images/New/outfit/060A8750.jpg', alt: 'Outfit ceremony portrait' },
          { src: '/images/New/outfit/6X8A6324.JPG', alt: 'Designer outfit frame' },
          { src: '/images/New/outfit/6X8A6340.JPG', alt: 'Outfit detail portrait' },
          { src: '/images/New/outfit/6X8A6346.JPG', alt: 'Bridal outfit candid' },
          { src: '/images/New/outfit/6X8A6361.JPG', alt: 'Outfit celebration' },
          { src: '/images/New/outfit/6X8A6374.JPG', alt: 'Elegant outfit portrait' },
          { src: '/images/New/outfit/060A0052.JPG', alt: 'Bridal outfit detail' },
          { src: '/images/New/outfit/060A0091.JPG', alt: 'Traditional outfit portrait' },
          { src: '/images/New/outfit/3K5A5195.JPG', alt: 'Bridal outfit portrait' },
          { src: '/images/New/outfit/3K5A5224.JPG', alt: 'Traditional outfit detail' },
          { src: '/images/New/outfit/DSC01061.JPG', alt: 'Outfit celebration portrait' },
          { src: '/images/New/outfit/DSC_2953.JPG', alt: 'Outfit editorial frame' },
          { src: '/images/New/outfit/IMG_4762.JPG', alt: 'Styled outfit portrait' },
          { src: '/images/New/outfit/RS_10485.JPG', alt: 'Outfit reception look' },
        ],
      },
      {
        id: 'mk-1',
        category: 'makeup',
        categoryLabel: 'Makeup',
        title: 'Makeup Collection',
        coverImage: '/images/New/makup/060A5339.jpg',
        coverAlt: 'Bridal makeup portrait',
        gallery: [
          { src: '/images/New/makup/060A5339.jpg', alt: 'Makeup detail portrait' },
          { src: '/images/New/makup/060A5354.jpg', alt: 'Makeup ceremony portrait' },
          { src: '/images/New/makup/DSC_2704.JPG', alt: 'Elegant bridal makeup' },
          { src: '/images/New/makup/060A5375.jpg', alt: 'Bridal makeup portrait' },
          { src: '/images/New/makup/190A2558.JPG', alt: 'Makeup close-up portrait' },
          { src: '/images/New/makup/IMG_4500.JPG', alt: 'Makeup styling portrait' },
          { src: '/images/New/makup/IMG_4575.JPG', alt: 'Bridal beauty portrait' },
          { src: '/images/New/makup/NISH0609.JPG', alt: 'Makeup candid frame' },
          { src: '/images/New/makup/_MP_2265.JPG', alt: 'Final bridal look' },
        ],
      },
      {
        id: 'sungeet-1',
        category: 'sungeet',
        categoryLabel: 'Sungeet',
        title: 'Sungeet Collection',
        coverImage: '/images/New/pre-wedding/060A7886.jpg',
        coverAlt: 'Sungeet celebration portrait',
        gallery: [
          { src: '/images/New/pre-wedding/060A7886.jpg', alt: 'Sungeet celebration portrait' },
          { src: '/images/New/pre-wedding/060A8183.jpg', alt: 'Sungeet couple portrait' },
          { src: '/images/New/pre-wedding/12_20261115_211038_0010.png', alt: 'Sungeet celebration frame' },
          { src: '/images/New/pre-wedding/ee8fe5c9-2a43-4eae-a24d-43f9cd55d38b.JPG', alt: 'Sungeet editorial portrait' },
          { src: '/images/New/pre-wedding/F3B400AA-693E-476C-A49D-B7629C65924A.JPEG', alt: 'Sungeet celebration frame' },
          { src: '/images/New/pre-wedding/IMG_20251218231632586.JPG', alt: 'Sungeet candid moment' },
          { src: '/images/New/pre-wedding/IMG_9145.JPG', alt: 'Sungeet portrait' },
          { src: '/images/New/pre-wedding/TSH_6650.jpg', alt: 'Sungeet celebration portrait' },
        ],
      },
    ] as PortfolioCollection[],
  },

  featured: {
    eyebrow: 'Featured',
    titleRegular: 'Frames we',
    titleItalic: 'return to',
    note: 'Little moments that say everything.',
    items: [
      {
        id: 'feat-1',
        image: '/images/New/wedding/WhatsApp Image 2026-11-27 at 12.37.21 AM.jpeg',
        alt: 'Wedding couple sharing a joyful moment',
        caption: 'Together, in the moment',
      },
      {
        id: 'feat-2',
        image: '/images/New/wedding/WhatsApp Image 2026-11-27 at 12.38.31 AM.jpeg',
        alt: 'Wedding ceremony celebration with family',
        caption: 'At ease in your own light',
      },
      {
        id: 'feat-3',
        image: '/images/New/pre-wedding/060A8183.jpg',
        alt: 'Sungeet couple portrait',
        caption: 'Somewhere worth remembering',
      },
      {
        id: 'feat-4',
        image: '/images/New/makup/060A5375.jpg',
        alt: 'Bridal makeup portrait',
        caption: 'A quiet moment before the celebration',
      },
      {
        id: 'feat-5',
        image: '/images/New/outfit/6X8A6324.JPG',
        alt: 'Bridal outfit portrait',
        caption: 'Details made for the story',
      },
      {
        id: 'feat-6',
        image: '/images/New/mehndi/TSH_7348.jpg',
        alt: 'Mehndi celebration portrait',
        caption: 'The joy in every ritual',
      },
    ] as FeaturedFrame[],
  },

  services: {
    eyebrow: 'Wedding photography & films · The Wedding Affairs',
    titleRegular: 'How we can',
    titleItalic: 'help',
    items: [
      {
        id: 'svc-candid',
        title: 'Candid Photography',
        description:
          'Natural, unposed frames of the laughter, glances and emotions that make your wedding day yours.',
        image: '/images/New/wedding/WhatsApp Image 2026-11-27 at 12.37.37 AM.jpeg',
        imageAlt: 'Candid wedding moment',
        ctaLabel: 'Enquire about weddings →',
        ctaHref: WHATSAPP_URL,
      },
      {
        id: 'svc-traditional',
        title: 'Traditional Photography',
        description:
          'Every ritual, tradition and family moment of your wedding, carefully documented.',
        image: '/images/New/wedding/WhatsApp Image 2026-11-27 at 12.38.48 AM.jpeg',
        imageAlt: 'Traditional wedding ceremony moment',
        ctaLabel: 'Enquire about traditional →',
        ctaHref: WHATSAPP_URL,
      },
      {
        id: 'svc-cinematic',
        title: 'Cinematic Films',
        description:
          'Story-driven wedding films edited with music, sound and emotion so you can relive the day.',
        image: '/images/New/wedding/WhatsApp Image 2026-11-27 at 12.46.34 AM.jpeg',
        imageAlt: 'Cinematic wedding reception moment',
        ctaLabel: 'Enquire about films →',
        ctaHref: WHATSAPP_URL,
      },
      {
        id: 'svc-prewedding',
        title: 'Pre-Wedding Shoots',
        description:
          'Relaxed, scenic sessions designed around your story before the wedding celebrations begin.',
        image: '/images/New/pre-wedding/IMG_9145.JPG',
        imageAlt: 'Couple during an outdoor pre-wedding session',
        ctaLabel: 'Enquire about pre-wedding →',
        ctaHref: WHATSAPP_URL,
      },
    ] as ServiceItem[],
  },

  whyChooseUs: {
    eyebrow: 'Why choose us',
    titleRegular: 'Made with',
    titleItalic: 'care',
    reasons: [
      {
        number: '01',
        title: 'Attention to detail',
        description:
          'Every frame is considered, from the light to the smallest expression.',
      },
      {
        number: '02',
        title: 'Creative storytelling',
        description:
          'Images that read as a story, not just a checklist of moments.',
      },
      {
        number: '03',
        title: 'Personal approach',
        description:
          'Every session is planned around you and what matters most.',
      },
      {
        number: '04',
        title: 'Polished delivery',
        description:
          'Careful editing and a considered, easy-to-share gallery.',
      },
    ] as ReasonItem[],
  },

  philosophy: {
    eyebrow: 'The philosophy',
    quote:
      '“We don’t just capture moments — we create memories that you can cherish for a lifetime.”',
    author: 'The Wedding Affairs',
  },

  videoTestimonials: {
    eyebrow: 'Client love',
    titleRegular: 'Hear it from our',
    titleItalic: 'couples',
    subtitle:
      'Real words from the couples whose wedding stories we’ve had the joy of capturing.',
    items: [
      {
        id: 'vid-wedding',
        heading: 'Wedding Celebration',
        couple: '',
        caption:
          'A cinematic journey through the heartfelt rituals, joyful celebrations and unforgettable moments of a wedding day.',
        // videoSrc: '/images/New/wedding vdo/Sanket -- Stephanie.mp4',
        thumbnailImage: '/images/New/wedding/IMG_7354.JPG.jpeg',
        thumbnailAlt: 'Wedding celebration video preview',
        youtubeId: 'https://youtu.be/1nAScBsdJqE'
      },
      {
        id: 'vid-pre-wedding',
        heading: 'Pre-Wedding Story',
        couple: '',
        caption:
          'A warm, story-led pre-wedding film that captures natural smiles, shared glances and the beginning of a beautiful journey.',
        // videoSrc: '/images/New/pre-wedding vdo/shikha & pakshal pre-wedding.mp4',
        thumbnailImage: '/images/New/pre-wedding/060A7886.jpg',
        thumbnailAlt: 'Sungeet video preview',
        youtubeId: 'https://youtu.be/X6p4XlrgI0M'
      },
    ] as VideoTestimonial[],
  },

  instagram: {
    eyebrow: 'A little more on Instagram',
    handle: '@the.weddingaffairs_',
    profileUrl: 'https://www.instagram.com/the.weddingaffairs_/',
    ctaLabel: 'Follow along →',
    posts: [
      {
        id: 'ig-1',
        image: '/images/New/wedding/WhatsApp Image 2026-11-27 at 12.37.21 AM.jpeg',
        alt: 'Wedding celebration on Instagram',
        href: 'https://www.instagram.com/the.weddingaffairs_/',
      },
      {
        id: 'ig-2',
        image: '/images/New/pre-wedding/060A8183.jpg',
        alt: 'Sungeet portrait on Instagram',
        href: 'https://www.instagram.com/the.weddingaffairs_/',
      },
      {
        id: 'ig-3',
        image: '/images/New/mehndi/IMG_6619.JPG.jpeg',
        alt: 'Mehndi celebration on Instagram',
        href: 'https://www.instagram.com/the.weddingaffairs_/',
      },
      {
        id: 'ig-4',
        image: '/images/New/makup/060A5339.jpg',
        alt: 'Bridal makeup on Instagram',
        href: 'https://www.instagram.com/the.weddingaffairs_/',
      },
      {
        id: 'ig-5',
        image: '/images/New/outfit/060A8740.jpg',
        alt: 'Bridal outfit on Instagram',
        href: 'https://www.instagram.com/the.weddingaffairs_/',
      },
      {
        id: 'ig-6',
        image: '/images/New/Weeding photo designs _20261125_164545_0000.png',
        alt: 'Wedding photography design on Instagram',
        href: 'https://www.instagram.com/the.weddingaffairs_/',
      },
    ] as InstagramPost[],
  },

  contact: {
    eyebrow: 'Your story starts here',
    titleRegular: 'Make room for the',
    titleItalic: 'real moments.',
    subtitle:
      'A glance, a laugh, the happy chaos in between. Let’s create memories you can cherish for a lifetime.',
    cta: {
      label: 'Plan Your Wedding',
      href: WHATSAPP_URL,
    },
    details: {
      phone: '+91 98815 61654',
      phoneHref: 'tel:+919881561654',
      email: 'WhatsApp for enquiries',
      emailHref: WHATSAPP_URL,
      instagramHandle: '@the.weddingaffairs_',
      instagramUrl: 'https://www.instagram.com/the.weddingaffairs_/',
      officeLines: ['Wedding Photography & Films', 'Available for bookings'],
    },
    socialLinks: [
      { label: 'Instagram', handle: '@the.weddingaffairs_', href: 'https://www.instagram.com/the.weddingaffairs_/' },
    ] as SocialLinkItem[],
  },

  footer: {
    addressSummary:
      'Wedding photography & cinematography · +91 98815 61654',
    copyright: '© 2026 The Wedding Affairs. All rights reserved.',
    creditLabel: 'The Wedding Affairs',
    creditUrl: '#home',
  },

  floatingActions: {
    whatsappHref: WHATSAPP_URL,
    whatsappAriaLabel: 'Chat on WhatsApp',
  },
};
