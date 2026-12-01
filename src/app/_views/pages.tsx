import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import type { Locale } from '@/content/types';
import { getPage, getPricingPage, getSiteContent } from '@/lib/content';
import { localePath, locales } from '@/lib/i18n';
import { SectionRenderer } from '@/components/sections/SectionRenderer';
import { PricingView } from '@/components/pricing/Pricing';

/** Linkovi ka istoj stranici na drugim jezicima (hreflang). */
const alternates = (path: string): Metadata['alternates'] => ({
  canonical: path,
  languages: Object.fromEntries(locales.map((l) => [l, localePath(l, path)])),
});

/* ---------- Početna ---------- */

export async function homeMetadata(locale: Locale): Promise<Metadata> {
  const page = await getPage('/', locale);
  if (!page) return {};
  return {
    title: { absolute: page.meta.title },
    description: page.meta.description,
    alternates: { ...alternates('/'), canonical: localePath(locale, '/') },
  };
}

export async function HomeView({ locale }: { locale: Locale }) {
  const [page, site] = await Promise.all([getPage('/', locale), getSiteContent(locale)]);
  if (!page) notFound();
  return <SectionRenderer sections={page.sections} site={site} />;
}

/* ---------- Pricing ---------- */

export async function pricingMetadata(locale: Locale): Promise<Metadata> {
  const page = await getPricingPage(locale);
  return {
    title: page.meta.title,
    description: page.meta.description,
    alternates: { ...alternates('/pricing'), canonical: localePath(locale, '/pricing') },
  };
}

export async function PricingPageView({ locale }: { locale: Locale }) {
  const page = await getPricingPage(locale);
  return <PricingView content={page} />;
}
