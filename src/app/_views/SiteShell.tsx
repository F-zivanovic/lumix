import type { Locale } from '@/content/types';
import { getSiteContent } from '@/lib/content';
import { Header } from '@/components/layout/Header/Header';
import { Footer } from '@/components/layout/Footer/Footer';
import { HtmlLang } from './HtmlLang';

/** Header + sadržaj + footer za jedan jezik. */
export async function SiteShell({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  const site = await getSiteContent(locale);
  return (
    <>
      <HtmlLang locale={locale} />
      <Header site={site} />
      <main>{children}</main>
      <Footer site={site} />
    </>
  );
}
