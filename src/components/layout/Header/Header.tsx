'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import type { Locale, SiteContent } from '@/content/types';
import { Icon } from '@/components/ui';
import { localePath, splitLocale } from '@/lib/i18n';
import { LanguageSelect } from './LanguageSelect';
import styles from './Header.module.css';

interface HeaderProps {
  site: SiteContent;
}

/** Id sekcije iz linka '/#product' → 'product'. */
const hashOf = (href: string) => (href.includes('#') ? href.split('#')[1] : null);

export function Header({ site }: HeaderProps) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [section, setSection] = useState<string | null>(null);
  const pathname = usePathname();
  const router = useRouter();
  const { locale, path } = splitLocale(pathname);
  const onHome = path === '/';
  const href = (p: string) => localePath(site.locale, p);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  // Na početnoj: aktivna je stavka čija je sekcija trenutno na sredini ekrana
  useEffect(() => {
    setSection(null);
    if (!onHome) return;
    const targets = site.nav
      .map((i) => hashOf(i.href))
      .map((id) => (id ? document.getElementById(id) : null))
      .filter((el): el is HTMLElement => !!el);
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setSection(e.target.id);
          else setSection((cur) => (cur === e.target.id ? null : cur));
        }
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    targets.forEach((t) => io.observe(t));
    return () => io.disconnect();
  }, [onHome, site.nav]);

  const isActive = (itemHref: string) => {
    const id = hashOf(itemHref);
    return id ? onHome && section === id : path === itemHref || path.startsWith(`${itemHref}/`);
  };

  /** Ista stranica na drugom jeziku (čuva i sekciju iz adrese). */
  const switchLocale = (to: Locale) => {
    setOpen(false);
    if (to === locale) return;
    router.push(`${localePath(to, path)}${window.location.search}${window.location.hash}`);
  };

  const instagram = site.footer.social.find((s) => s.icon === 'instagram');

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ''} ${open ? styles.isOpen : ''}`}>
      <div className={styles.inner}>
        <Link href={href('/')} className={styles.logo} aria-label={`${site.name} — ${site.ui.home}`} onClick={() => setOpen(false)}>
          <Image src={site.logo.src} alt={site.logo.alt} width={site.logo.width} height={site.logo.height} priority sizes="129px" />
        </Link>

        <nav className={`${styles.nav} ${open ? styles.navOpen : ''}`} aria-label={site.ui.mainNav}>
          <ul className={styles.navList}>
            {site.nav.map((item, i) => (
              <li key={item.href} style={{ '--i': i } as React.CSSProperties}>
                <Link
                  href={href(item.href)}
                  className={styles.navLink}
                  aria-current={isActive(item.href) ? 'page' : undefined}
                  onClick={() => setOpen(false)}
                >
                  <span className={styles.navIndex} aria-hidden>
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className={styles.navLabel}>{item.label}</span>
                  <span className={styles.navDot} aria-hidden />
                </Link>
              </li>
            ))}
          </ul>

          <div className={styles.actions}>
            <div className={styles.desktopOnly}>
              <LanguageSelect languages={site.languages} current={locale} label={site.ui.language} onSelect={switchLocale} />
            </div>
            {(site.login || site.businessLogin) && (
              <div className={styles.loginRow}>
                {site.login && (
                  <Link href={href(site.login.href)} className={styles.login}>
                    {site.login.label}
                  </Link>
                )}
                {site.businessLogin && (
                  <Link href={href(site.businessLogin.href)} className={styles.businessLogin}>
                    {site.businessLogin.label}
                    <Icon name="arrow-up-right" size={18} className={styles.mobileOnlyIcon} />
                  </Link>
                )}
              </div>
            )}
          </div>

          {/* Samo mobilni meni: jezik (SR / EN) i Instagram */}
          <div className={styles.menuFooter}>
            <div className={styles.langSwitch} role="group" aria-label={site.ui.language}>
              {[...site.languages].reverse().map((l, i) => (
                <span key={l.code} className={styles.langItem}>
                  {i > 0 && <span aria-hidden>/</span>}
                  <button type="button" aria-pressed={l.code === locale} lang={l.code} onClick={() => switchLocale(l.code)}>
                    {l.short}
                  </button>
                </span>
              ))}
            </div>
            {instagram && (
              <a href={instagram.href} target="_blank" rel="noopener noreferrer" className={styles.social} aria-label={instagram.label}>
                <Icon name="instagram" size={22} />
              </a>
            )}
          </div>
        </nav>

        <button
          type="button"
          className={styles.burger}
          aria-expanded={open}
          aria-label={open ? site.ui.closeMenu : site.ui.openMenu}
          onClick={() => setOpen((v) => !v)}
        >
          <Icon name={open ? 'close' : 'menu'} size={26} />
        </button>
      </div>
    </header>
  );
}
