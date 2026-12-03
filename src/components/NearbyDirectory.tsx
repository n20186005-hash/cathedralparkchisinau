import { attractionPath, directoryTitle, localeIndex, type Attraction } from '@/lib/nearby';
import type { AppLocale } from '@/lib/seo';

export default function NearbyDirectory({ locale, places, heading = directoryTitle[locale] }: {
  locale: AppLocale;
  places: Attraction[];
  heading?: string;
}) {
  const index = localeIndex(locale);

  return <section className="space-y-4">
    <h2 className="font-display text-2xl font-semibold">{heading}</h2>
    <ul className="grid gap-3 sm:grid-cols-2">
      {places.map((place) => <li key={place.slug}>
        <a className="block rounded-xl border px-5 py-4 font-medium hover:underline"
          style={{ background: 'var(--card-bg)', borderColor: 'var(--border-color)', color: 'var(--accent)' }}
          href={`/${locale}${attractionPath(place.slug)}`}>
          {place.names[index]}
        </a>
      </li>)}
    </ul>
  </section>;
}
