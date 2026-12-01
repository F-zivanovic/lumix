import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getBookingPage, getSalons, getSiteContent } from '@/lib/content';
import { SalonFinder } from '@/components/salons/SalonFinder';
import { ClosingCta } from '@/components/sections/ClosingCta/ClosingCta';

export async function generateMetadata(): Promise<Metadata> {
  const page = await getBookingPage();
  return { title: page.meta.title, description: page.meta.description };
}

export default async function BookingPage() {
  // Booking je za sada isključen (jedan salon) — uključuje se u content/*/site.ts → features.booking
  if (!(await getSiteContent()).features.booking) notFound();
  const [page, salons] = await Promise.all([getBookingPage(), getSalons()]);
  return (
    <>
      <SalonFinder content={page} salons={salons} />
      <ClosingCta {...page.closing} />
    </>
  );
}
