import Link from 'next/link';
import type { AnchorHTMLAttributes } from 'react';
import { isExternal } from '@/lib/i18n';

type SmartLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };

/** Interni linkovi idu kroz next/link, spoljni (Instagram, mailto) se otvaraju u novom tabu. */
export function SmartLink({ href, children, ...rest }: SmartLinkProps) {
  if (isExternal(href)) {
    const newTab = href.startsWith('http');
    return (
      <a href={href} {...(newTab ? { target: '_blank', rel: 'noopener noreferrer' } : {})} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} {...rest}>
      {children}
    </Link>
  );
}
