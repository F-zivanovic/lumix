/**
 * Jezici sajta. Engleski je podrazumevani i nema prefiks (/pricing),
 * srpski je pod /sr (/sr/pricing). Ista stranica na oba jezika ima istu putanju posle prefiksa.
 */
import type { Locale } from '@/content/types';

export const locales: Locale[] = ['en', 'sr'];
export const defaultLocale: Locale = 'en';

/** Putanja za dati jezik: localePath('sr', '/pricing') → '/sr/pricing', localePath('sr', '/#product') → '/sr#product'. */
export function localePath(locale: Locale, path: string): string {
  if (locale === defaultLocale) return path;
  if (path === '/' || path === '') return `/${locale}`;
  if (path.startsWith('/#')) return `/${locale}${path.slice(1)}`;
  return `/${locale}${path}`;
}

/** Jezik i putanja bez prefiksa: '/sr/pricing' → { locale: 'sr', path: '/pricing' }. */
export function splitLocale(pathname: string): { locale: Locale; path: string } {
  for (const l of locales) {
    if (l === defaultLocale) continue;
    if (pathname === `/${l}`) return { locale: l, path: '/' };
    if (pathname.startsWith(`/${l}/`)) return { locale: l, path: pathname.slice(l.length + 1) };
  }
  return { locale: defaultLocale, path: pathname || '/' };
}

export const isExternal = (href: string) => /^(https?:|mailto:|tel:)/.test(href);
