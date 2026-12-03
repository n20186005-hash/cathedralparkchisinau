import { setRequestLocale } from 'next-intl/server';
import { directoryTitle, nearbyPath } from '@/lib/nearby';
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
        <div className="section-padding text-center">
          <a className="font-medium underline" style={{ color: 'var(--accent)' }} href={`/${locale}${nearbyPath}`}>
            {directoryTitle[locale as AppLocale]}
          </a>
        </div>
      </main>
      <Footer />
    </>
  );
}
