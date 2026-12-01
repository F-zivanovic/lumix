import type { SiteContent } from '../types';
import { INSTAGRAM_URL } from '../en/site';

export const site: SiteContent = {
  locale: 'sr',
  name: 'Lumix Book',
  logo: { src: '/images/lumix-logo.webp', alt: 'Lumix Book', width: 2000, height: 497 },
  nav: [
    { label: 'Kako funkcioniše', href: '/#how-it-works' },
    { label: 'Za koga je', href: '/#who-its-for' },
    { label: 'Proizvod', href: '/#product' },
    { label: 'Cene', href: '/pricing' },
  ],
  languages: [
    { code: 'en', label: 'English', short: 'EN' },
    { code: 'sr', label: 'Srpski', short: 'SR' },
  ],
  features: { booking: false },
  ui: {
    home: 'početna',
    mainNav: 'Glavna navigacija',
    footerNav: 'Navigacija u podnožju',
    openMenu: 'Otvori meni',
    closeMenu: 'Zatvori meni',
    language: 'Jezik',
  },
  footer: {
    links: [
      { label: 'Za koga je', href: '/#who-its-for' },
      { label: 'Kako funkcioniše', href: '/#how-it-works' },
      { label: 'Proizvod', href: '/#product' },
      { label: 'Cene', href: '/pricing' },
    ],
    social: [{ label: 'Instagram', href: INSTAGRAM_URL, icon: 'instagram' }],
    legal: [
      { label: 'Politika privatnosti', href: '/privacy-policy' },
      { label: 'Uslovi korišćenja', href: '/terms' },
    ],
  },
};
