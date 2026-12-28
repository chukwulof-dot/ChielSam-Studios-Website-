import heroStudioWorld from '../assets/images/hero_studio_world_1798464509171.jpg';

export const STUDIO_HERO_IMAGE = heroStudioWorld;

/**
 * Central editable configuration for CHIELSAM STUDIOS.
 * Update logo, Google Play Store developer URL, contact placeholders,
 * social links, and studio identity copy here.
 */
export const STUDIO_CONFIG = {
  name: 'CHIELSAM STUDIOS',
  shortName: 'CHIELSAM',
  descriptor: 'STUDIOS',
  slogan: 'WE CREATE WORLDS. YOU EXPERIENCE THEM.',
  tagline: 'Video Game Development Studio',

  // Swap `imageUrl` with your official logo asset path (e.g. "/assets/logo.png")
  // to replace the text-based studio logo everywhere across the site.
  logo: {
    imageUrl: null as string | null,
    alt: 'CHIELSAM STUDIOS logo',
  },

  // Editable Google Play Store developer page URL.
  // Replace `null` with your verified Google Play developer URL when published.
  // Never invent a fake developer account URL.
  googlePlayStoreUrl: null as string | null,

  contact: {
    phoneLocal: '09069527141',
    phoneInternational: '+234 906 952 7141',
    telHref: 'tel:+2349069527141',
    whatsappUrl: 'https://wa.me/2349069527141',
    // Editable placeholder — replace with your official verified email when ready.
    email: null as string | null,
    emailPlaceholderLabel: '[Official Studio Email — To Be Added]',
    // Editable placeholder — add your registered business address when ready.
    locationPlaceholderLabel: '[Studio Address — Editable Placeholder]',
  },

  // Editable social media placeholders — populate verified URLs only.
  socialLinks: [
    { id: 'youtube', label: 'YouTube', url: null as string | null, handlePlaceholder: 'Channel URL pending' },
    { id: 'x', label: 'X (Twitter)', url: null as string | null, handlePlaceholder: 'Profile URL pending' },
    { id: 'instagram', label: 'Instagram', url: null as string | null, handlePlaceholder: 'Profile URL pending' },
    { id: 'discord', label: 'Discord', url: null as string | null, handlePlaceholder: 'Invite URL pending' },
    { id: 'tiktok', label: 'TikTok', url: null as string | null, handlePlaceholder: 'Profile URL pending' },
  ],

  legal: {
    privacyPolicyUrl: './privacy-policy.html',
    termsOfServiceUrl: './terms-of-service.html',
    accountDeletionUrl: './account-deletion.html',
    gamePrivacyTemplateUrl: './game-privacy-template.html',
    effectiveDate: '[Insert Effective Date]',
    lastUpdatedDate: '[Insert Last Updated Date]',
  },

  copyrightYear: new Date().getFullYear(),
};

export interface StudioPrinciple {
  index: string;
  title: string;
  description: string;
}

export const ABOUT_CONTENT = {
  story: [
    'ChielSam Studios is a creative video game development company founded with a clear focus: designing original interactive worlds and memorable gaming experiences for players.',
    'Rather than rushing unfinished work or overpromising timelines, our studio places craft, clear communication, and long-term durability at the heart of how we operate.',
    'This corporate portal serves as the official source for ChielSam Studios announcements, updates, scheduled events, direct contact channels, and public privacy documentation.',
  ],
  whoWeAre:
    'ChielSam Studios is an independent video game development studio committed to building enjoyable, immersive, and well-crafted interactive experiences while maintaining transparent, respectful relationships with our audience and partners.',
  vision:
    'To stand as an established international game development studio recognized for original worlds, creative discipline, and unforgettable player experiences.',
  mission:
    'To craft immersive, enjoyable, and reliable video games while communicating openly with our players through verified releases, official announcements, and clear privacy standards.',
  philosophy: [
    {
      index: '01',
      title: 'World & Atmosphere First',
      description:
        'Every experience begins with a coherent identity—visual clarity, intentional mood, and responsive design working in service of the player.',
    },
    {
      index: '02',
      title: 'Quality Over Rush',
      description:
        'We communicate titles only when they are ready to be announced or discovered through official release channels such as Google Play.',
    },
    {
      index: '03',
      title: 'Direct Accountability',
      description:
        'From player support to business partnerships, our studio provides accessible human contact channels and transparent legal policies.',
    },
    {
      index: '04',
      title: 'Built for Every Screen',
      description:
        'Whether on an Android handset, tablet, or desktop workstation, every studio touchpoint is engineered to be crisp, legible, and fast.',
    },
  ] as StudioPrinciple[],
  values: [
    {
      index: '01',
      title: 'Creativity',
      description: 'Pursuing original concepts and meaningful interactive worlds with conviction.',
    },
    {
      index: '02',
      title: 'Craftsmanship',
      description: 'Maintaining high standards across visual presentation, responsiveness, and stability.',
    },
    {
      index: '03',
      title: 'Transparency',
      description: 'Publishing verified studio announcements, accurate updates, and honest privacy disclosures.',
    },
    {
      index: '04',
      title: 'Player Respect',
      description: 'Treating players’ time, attention, and personal privacy with genuine care.',
    },
  ] as StudioPrinciple[],
  futureGoals: [
    'Publish and support original ChielSam Studios games through verified official storefront channels.',
    'Keep players and partners informed through this official announcement, update, and event hub.',
    'Expand multi-device accessibility, mobile performance, and international studio partnerships.',
    'Maintain standalone, game-specific privacy documentation for every published title.',
  ],
};

export const ENQUIRY_TYPES = [
  { id: 'business', label: 'Business Enquiries', summary: 'Publishing, licensing, and commercial matters.' },
  { id: 'partnership', label: 'Partnership Enquiries', summary: 'Co-development, collaboration, and distribution.' },
  { id: 'general', label: 'General Enquiries', summary: 'Press, studio information, and general correspondence.' },
  { id: 'support', label: 'Game Support Enquiries', summary: 'Player assistance, feedback, and technical support.' },
] as const;

export type EnquiryTypeId = (typeof ENQUIRY_TYPES)[number]['id'];
