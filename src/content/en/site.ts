import type { SiteContent } from '../types';

/** Kontakt dok ne postoje registracija i demo stranice — sva CTA dugmad vode ovde. */
export const INSTAGRAM_URL = 'https://www.instagram.com/lumixbook';

export const site: SiteContent = {
  locale: 'en',
  name: 'Lumix Book',
  logo: { src: '/images/lumix-logo.webp', alt: 'Lumix Book', width: 2000, height: 497 },
  nav: [
    { label: 'How It Works', href: '/#how-it-works' },
    { label: 'Who It’s For', href: '/#who-its-for' },
    { label: 'Product', href: '/#product' },
    { label: 'Pricing', href: '/pricing' },
    // { label: 'Booking', href: '/booking' }, — vraća se kada bude više salona (features.booking)
  ],
  languages: [
    { code: 'en', label: 'English', short: 'EN' },
    { code: 'sr', label: 'Srpski', short: 'SR' },
  ],
  features: { booking: false },
  ui: {
    home: 'home',
    mainNav: 'Main',
    footerNav: 'Footer',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    language: 'Language',
  },
  footer: {
    links: [
      { label: 'Who It’s For', href: '/#who-its-for' },
      { label: 'How It Works', href: '/#how-it-works' },
      { label: 'Product', href: '/#product' },
      { label: 'Pricing', href: '/pricing' },
    ],
    social: [{ label: 'Instagram', href: INSTAGRAM_URL, icon: 'instagram' }],
    legal: [
      { label: 'Privacy Policy', href: '/privacy-policy' },
      { label: 'Terms & Conditions', href: '/terms' },
    ],
  },
};
