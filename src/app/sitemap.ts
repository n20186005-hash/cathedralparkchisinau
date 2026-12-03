import { attractions, attractionPath, nearbyPath } from '@/lib/nearby';
import type { MetadataRoute } from 'next';
import { SITE_URL, LOCALES, HREFLANG } from '@/lib/seo';

const pagePaths = ['', nearbyPath, '/parks-in-chisinau', ...attractions.map(({ slug }) => attractionPath(slug))];

export default function sitemap(): MetadataRoute.Sitemap {
  const out: MetadataRoute.Sitemap = [];

  for (const p of pagePaths) {
    const languages: Record<string, string> = {};
    for (const loc of LOCALES) {
      languages[HREFLANG[loc]] = `${SITE_URL}/${loc}${p}`;
    }
    languages['x-default'] = `${SITE_URL}/zh${p}`;

    for (const loc of LOCALES) {
      out.push({
        url: `${SITE_URL}/${loc}${p}`,
        changeFrequency: p === '' ? 'monthly' : 'yearly',
        priority: p === '' ? 1 : 0.6,
        alternates: { languages },
      });
    }
  }

  return out;
}
