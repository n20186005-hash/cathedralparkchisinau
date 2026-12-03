import NearbyDirectory from '@/components/NearbyDirectory';
import { attractions, featuredParks } from '@/lib/nearby';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { topics, type TopicKey } from '@/lib/topicContent';
import type { AppLocale } from '@/lib/seo';

export default function TopicPage({
  topicKey,
  locale,
}: {
  topicKey: TopicKey;
  locale: AppLocale;
}) {
  const c = topics[topicKey][locale];

  return (
    <>
      <Header />
      <main className="pt-16">
        <section className="section-padding">
          <div className="max-w-4xl mx-auto">
            <h1
              className="font-display text-4xl sm:text-5xl font-bold mb-6"
              style={{ color: 'var(--text-primary)' }}
            >
              {c.h1}
            </h1>
            <p
              className="text-lg leading-relaxed mb-12"
              style={{ color: 'var(--text-secondary)' }}
            >
              {c.intro}
            </p>
            <div className="space-y-10">
              {c.sections.map((s, i) => (
                <div key={i}>
                  <h2
                    className="font-display text-2xl font-semibold mb-3"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {s.heading}
                  </h2>
                  <p
                    className="leading-relaxed"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    {s.body}
                  </p>
                </div>
              ))}
            </div>
            <div className="mt-12">
              <NearbyDirectory locale={locale} places={topicKey === 'parks-in-chisinau' ? featuredParks : attractions} />
            </div>
          </div>
        </section>

        <section className="section-padding" style={{ background: 'var(--bg-secondary)' }}>
          <div className="max-w-4xl mx-auto">
            <h2
              className="font-display text-2xl font-semibold mb-6"
              style={{ color: 'var(--text-primary)' }}
            >
              {c.relatedTitle}
            </h2>
            <div className="flex flex-col gap-3">
              {c.related.map((link, i) => (
                <a
                  key={i}
                  href={`/${locale}${link.href}`}
                  className="rounded-xl px-5 py-4 font-medium transition-colors hover:opacity-90"
                  style={{
                    background: 'var(--card-bg)',
                    border: '1px solid var(--border-color)',
                    color: 'var(--accent)',
                  }}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
