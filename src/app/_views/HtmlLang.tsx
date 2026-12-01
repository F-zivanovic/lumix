'use client';

import { useEffect } from 'react';
import type { Locale } from '@/content/types';

/** Postavlja <html lang> za jezik stranice (korenski layout je zajednički za oba jezika). */
export function HtmlLang({ locale }: { locale: Locale }) {
  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);
  return null;
}
