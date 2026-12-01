import type { Metadata, Viewport } from 'next';
import '@fontsource-variable/inter';
import './globals.css';

export const metadata: Metadata = {
  title: { default: 'Lumix Book', template: '%s — Lumix Book' },
  description: 'Online booking system for businesses that depend on appointments.',
};

// viewportFit: 'cover' → podnožje se proteže i ispod donje trake telefona (bez belog dela)
export const viewport: Viewport = { themeColor: '#01121c', viewportFit: 'cover' };

/** Korenski layout. Header i footer dolaze iz layout-a jezika: (en)/layout.tsx i sr/layout.tsx. */
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
