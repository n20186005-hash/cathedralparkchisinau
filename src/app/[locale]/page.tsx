import { setRequestLocale } from 'next-intl/server';
import { attractions, nearbyPath } from '@/lib/nearby';
import NearbyDirectory from '@/components/NearbyDirectory';
import { editorial } from '@/lib/nearbyEditorial';
import type { AppLocale } from '@/lib/seo';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Intro from '@/components/Intro';
import BasicInfo from '@/components/BasicInfo';
import HoursSection from '@/components/HoursSection';
import TicketsSection from '@/components/TicketsSection';
import PrecautionsSection from '@/components/PrecautionsSection';
import TransportSection from '@/components/TransportSection';
import InfoSection from '@/components/InfoSection';
import ScienceSection from '@/components/ScienceSection';
import RouteSection from '@/components/RouteSection';
import PhotoSpotsSection from '@/components/PhotoSpotsSection';
import Gallery from '@/components/Gallery';
import Reviews from '@/components/Reviews';
import MapEmbed from '@/components/MapEmbed';
import Footer from '@/components/Footer';

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <Header />
      <main>
        <Hero />
        <Intro />
        <BasicInfo />
        <HoursSection />
        <TicketsSection />
        <PrecautionsSection />
        <TransportSection />
        <InfoSection />
        <ScienceSection />
        <RouteSection />
        <PhotoSpotsSection />
        <Gallery />
        <Reviews />
        <MapEmbed />
        <section className="section-padding" style={{ background: 'var(--bg-secondary)' }}>
          <div className="mx-auto max-w-4xl space-y-5">
            <NearbyDirectory locale={locale as AppLocale} heading={editorial[locale as AppLocale].home} places={attractions.slice(0, 6)} />
            <a className="inline-block font-medium underline" style={{ color: 'var(--accent)' }} href={`/${locale}${nearbyPath}`}>
              {editorial[locale as AppLocale].all}
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
