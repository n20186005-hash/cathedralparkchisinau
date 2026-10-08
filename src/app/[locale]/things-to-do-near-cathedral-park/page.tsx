import { setRequestLocale } from 'next-intl/server';
import type { Metadata } from 'next';
import TopicPage from '@/components/TopicPage';
import { topics, type TopicKey } from '@/lib/topicContent';
import { buildAlternates, LOCALES, OG_LOCALE, SITE_URL, type AppLocale } from '@/lib/seo';

const KEY: TopicKey = 'things-to-do-near';
const SLUG = '/things-to-do-near-cathedral-park';

function coerceLocale(locale: string): AppLocale {
  return (LOCALES.includes(locale as AppLocale) ? locale : 'en') as AppLocale;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const appLocale = coerceLocale(locale);
  const c = topics[KEY][appLocale];
  const { canonical, languages } = buildAlternates(appLocale, SLUG);

  return {
    metadataBase: new URL(SITE_URL),
    title: c.metaTitle,
    description: c.metaDescription,
    alternates: { canonical, languages },
    openGraph: {
      title: c.metaTitle,
      description: c.metaDescription,
      url: canonical,
      siteName: 'Cathedral Park',
      locale: OG_LOCALE[appLocale],
      type: 'article',
    },
  };
}

export default async function Page({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const appLocale = coerceLocale(locale);
  setRequestLocale(locale);
  return <TopicPage topicKey={KEY} locale={appLocale} />;
}
