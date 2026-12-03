import { fieldLabels, venueFacts, visitFacts } from '@/lib/nearbyPractical';
import { managementNotes } from '@/lib/nearbyManagement';
import { editorial, extraPhotos } from '@/lib/nearbyEditorial';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import NearbyDirectory from '@/components/NearbyDirectory';
import { buildAlternates, LOCALES, OG_LOCALE, SITE_URL, type AppLocale } from '@/lib/seo';
import { attractions, attractionPath, attractionMap, mapDestination, localeIndex, labels, parkManagement } from '@/lib/nearby';
import { extra, verifiedAdmission, visit } from '@/lib/nearbyVisit';

type Props = { params: Promise<{ locale: string; slug: string }> };

export function generateStaticParams() {
  return attractions.map(({ slug }) => ({ slug }));
}

async function getPlace(params: Props['params']) {
  const { locale, slug } = await params;
  const language = LOCALES.find((candidate) => candidate === locale);
  const place = attractions.find((candidate) => candidate.slug === slug);
  if (!language || !place) notFound();
  return { place, locale: language, index: localeIndex(language) };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { place, locale, index } = await getPlace(params);
  const title = `${place.names[index]} · Chișinău`;
  const description = place.highlights[index];
  const alternates = buildAlternates(locale, attractionPath(place.slug));
  return {
    title, description, alternates,
    openGraph: {
      title, description, url: alternates.canonical, locale: OG_LOCALE[locale],
      type: 'article', images: [{ url: place.image, alt: place.names[index] }],
    },
  };
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return <section className="space-y-3">
    <h2 className="font-display text-2xl font-semibold">{title}</h2>
    <div className="space-y-3 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{children}</div>
  </section>;
}

const directionOrigin = encodeURIComponent('Parcul Catedralei, Chișinău, Moldova');

const greenSpaceOperator: Record<AppLocale, string> = {
  zh: '基希讷乌市绿地管理协会',
  en: 'Chișinău Municipal Green Spaces Management Association',
  ro: 'Î.M. Asociația de gospodărire a spațiilor verzi',
  ru: 'Муниципальное объединение по управлению зелёными насаждениями Кишинёва',
};

const historyMuseumOperator: Record<AppLocale, string> = {
  zh: '摩尔多瓦共和国文化部',
  en: 'Ministry of Culture of the Republic of Moldova',
  ro: 'Ministerul Culturii al Republicii Moldova',
  ru: 'Министерство культуры Республики Молдова',
};

export default async function Page({ params }: Props) {
  const { place, locale, index } = await getPlace(params);
  setRequestLocale(locale);
  const name = place.names[index];
  const guide = editorial[locale];
  const copy = labels[locale];
  const useful = extra[locale];
  const fields = fieldLabels[locale];
  const [generalAdmission, etiquette, route] = visit[place.kind as keyof typeof visit][index];
  const publishedAdmission = verifiedAdmission[place.slug];
  const admission = publishedAdmission?.copy[index] ?? generalAdmission;
  const venue = venueFacts[place.slug];
  const category = visitFacts[place.kind];
  const hours = (venue ?? category).hours[index];
  const price = (venue ?? category).price[index];
  const programmeUrl = venue?.url ?? publishedAdmission?.url ?? place.website;
  const ticketUrl = publishedAdmission?.url ?? programmeUrl;
  const url = buildAlternates(locale, attractionPath(place.slug)).canonical;
  const map = attractionMap(place);
  const address = `${place.address}, Chișinău`;
  const directions = `https://www.google.com/maps/dir/?api=1&origin=${directionOrigin}&destination=${mapDestination(place)}`;
  const duration = `${place.duration} ${useful[1]}${place.kind === 'theatre' ? ` · ${useful[9]}` : ''}`;
  const summaryRows = [
    [fields[2], <span lang="ro">{place.names[2]}</span>],
    [fields[3], category.type[index]],
    [copy[9], address],
    [fields[4], hours],
    [useful[0], duration],
  ];
  const note = managementNotes[place.slug];
  const management = note ? { text: note.copy[index], url: note.url }
    : place.kind === 'park'
      ? { text: guide.park(greenSpaceOperator[locale]), url: parkManagement }
      : place.slug === 'national-history-museum'
        ? { text: guide.management(historyMuseumOperator[locale]), url: 'https://mc.gov.md/' }
        : place.kind === 'church'
          ? { text: guide.localVisit, url: place.website }
          : { text: guide.management(name), url: place.website };
  const nextStop = attractions.find(({ slug }) => slug === place.nextStop)!;
  const nextName = nextStop.names[index];
  const nextMap = `https://www.google.com/maps/dir/?api=1&origin=${mapDestination(place)}&destination=${mapDestination(nextStop)}`;
  const nextGuide = `/${locale}${attractionPath(nextStop.slug)}`;
  const photoTip = place.photoTip[index];
  const detailPhoto = extraPhotos[place.slug];
  const nextLabel = `${guide.next} · ${nextName}`;
  const faq: [string, React.ReactNode][] = [
    [useful[4], place.planningTip[index]],
    [useful[5], <>{hours} {price}</>],
    [fields[11], <a className="underline" href={ticketUrl}>{copy[15]}</a>],
    [useful[6], etiquette],
    [guide.photograph, photoTip],
    [useful[7], <><a className="underline" href={directions + '&travelmode=walking'}>{guide.walk(name)}</a>{' · '}<a className="underline" href={directions + '&travelmode=transit'}>{guide.transit(name)}</a></>],
    [guide.paired, <a className="underline" href={nextGuide}>{nextLabel}</a>],
    [fields[12], <a className="underline" href={nextMap}>{guide.map(nextName)}</a>],
    [useful[8], duration],
  ];
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'TouristAttraction',
    '@id': url + '#attraction',
    name,
    description: place.history[index],
    image: SITE_URL + place.image,
    url,
    hasMap: map,
    address: { '@type': 'PostalAddress', streetAddress: place.address, addressLocality: 'Chișinău', addressCountry: 'MD' },
  };

  return <>
    <Header />
    <main className="pt-16" style={{ color: 'var(--text-primary)' }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
      <div className="section-padding">
        <article className="mx-auto max-w-4xl space-y-10">
          <header className="space-y-4">
            <h1 className="font-display text-4xl font-bold sm:text-5xl">{name}</h1>
            <p className="text-lg">{place.highlights[index]}</p>
            <p>{address} · <a href={map} className="underline">{guide.map(name)}</a></p>
            <p>{hours}</p>
            <a href={map} className="underline">{copy[7]}</a>
            <figure>
              {/* The photo lives with the site so the gallery works independently of the source host. */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={place.image} alt={name} className="aspect-[2/1] w-full rounded-xl object-cover" fetchPriority="high" />
              <figcaption className="mt-2 text-sm"><a className="underline" href={place.slug === 'national-art-museum' ? place.website : place.source}>{useful[10]}</a></figcaption>
            </figure>
          </header>
          <Section title={fields[0]}>
            <p>{place.history[index]}</p>
          </Section>
          <Section title={copy[0]}>
            <ul className="list-disc space-y-2 pl-5">
              <li>{place.planningTip[index]}</li>
              <li><strong>{useful[0]}</strong> · {duration}</li>
              <li>{etiquette}</li>
            </ul>
          </Section>
          <Section title={fields[1]}>
            <p>{place.highlights[index]}</p>
          </Section>
          <div className="rounded-xl border p-6" style={{ background: 'var(--card-bg)', borderColor: 'var(--border-color)' }}>
            <Section title={guide.about(name)}>
              <p>{management.text} <a className="underline" href={management.url}>{copy[14]}</a></p>
            </Section>
          </div>
          <Section title={copy[1]}>
            <dl className="divide-y overflow-hidden rounded-xl border" style={{ borderColor: 'var(--border-color)' }}>
              {summaryRows.map(([label, value], i) => (
                <div key={i} className="grid gap-1 px-4 py-3 sm:grid-cols-[minmax(9rem,1fr)_3fr] sm:gap-4">
                  <dt className="font-semibold">{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </Section>
          <Section title={fields[5]}>
            <p>{hours}</p>
            <a className="underline" href={programmeUrl}>{copy[15]}</a>
          </Section>
          <Section title={fields[6]}>
            <p>{price}</p>
            {publishedAdmission && <p>{admission}</p>}
            <a className="underline" href={ticketUrl}>{copy[15]}</a>
          </Section>
          <Section title={fields[7]}>
            <p>{venue?.transit?.[index] ?? useful[2]}</p>
            <ul className="space-y-2">
              <li><a className="underline" href={directions + '&travelmode=walking'}>{guide.walk(name)}</a></li>
              <li><a className="underline" href={directions + '&travelmode=transit'}>{guide.transit(name)}</a></li>
            </ul>
          </Section>
          <Section title={fields[8]}>
            <p>{place.history[index]}</p>
            <p>{place.highlights[index]}</p>
            <div className="mt-5 rounded-xl border p-5 sm:p-6" style={{ background: 'var(--card-bg)', borderColor: 'var(--border-color)' }}>
              <h3 className="mb-2 text-lg font-semibold" style={{ color: 'var(--text-primary)' }}>{fields[13]}</h3>
              <p>{place.onSiteGuide[index]}</p>
            </div>
          </Section>
          <Section title={copy[10]}><ol className="list-decimal space-y-2 pl-5">
            <li><a className="underline" href={directions + '&travelmode=walking'}>{guide.walk(name)}</a></li>
            <li>{route}</li>
            <li><a className="underline" href={nextGuide}>{nextLabel}</a>{' · '}<a className="underline" href={nextMap}>{guide.map(nextName)}</a></li>
          </ol></Section>
          <Section title={fields[9]}><p>{etiquette}</p></Section>
          <Section title={guide.photo}>
            <p>{photoTip}</p>
            {detailPhoto && <figure>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={detailPhoto.image} alt={detailPhoto.caption[index]} loading="lazy" className="max-h-[32rem] w-full rounded-xl object-contain" />
              <figcaption className="mt-2 text-sm"><a className="underline" href={place.source}>{detailPhoto.caption[index]}</a></figcaption>
            </figure>}
          </Section>
          <Section title={copy[12]}><p>{useful[3]}</p></Section>
          <Section title={copy[6]}><a className="underline" href={map}>{copy[7]}</a></Section>
          <Section title={copy[4]}>
            <p>{address}</p>
            <ul className="space-y-2">
              <li><a className="underline" href={directions + '&travelmode=walking'}>{guide.walk(name)}</a></li>
              <li><a className="underline" href={directions + '&travelmode=transit'}>{guide.transit(name)}</a></li>
              <li><a className="underline" href={map}>{guide.map(name)}</a></li>
            </ul>
          </Section>
          <Section title={copy[8]}>
            {faq.map(([question, answer]) => <details className="border-b py-3" style={{ borderColor: 'var(--border-color)' }} key={question}>
              <summary className="cursor-pointer font-medium">{question}</summary>
              <p className="pt-2">{answer}</p>
            </details>)}
          </Section>
          <NearbyDirectory locale={locale} heading={fields[10]} places={[nextStop, ...attractions
            .filter((candidate) => candidate.slug !== place.slug && candidate.slug !== nextStop.slug && candidate.kind === place.kind).slice(0, 3)]} />
        </article>
      </div>
    </main>
    <Footer />
  </>;
}
