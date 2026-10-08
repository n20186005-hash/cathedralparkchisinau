export const SITE_URL = 'https://www.cathedralparkchisinau.com';

export const LOCALES = ['zh', 'en', 'ro', 'ru'] as const;
export type AppLocale = (typeof LOCALES)[number];

export const HREFLANG: Record<AppLocale, string> = {
  zh: 'zh-CN',
  en: 'en',
  ro: 'ro',
  ru: 'ru',
};

export const OG_LOCALE: Record<AppLocale, string> = {
  zh: 'zh_CN',
  en: 'en_US',
  ro: 'ro_RO',
  ru: 'ru_RU',
};

/**
 * Build canonical + hreflang alternates for a given locale page.
 * @param locale   The page's own locale
 * @param relativePath  Path without locale prefix, e.g. '' or '/things-to-do-near-cathedral-park'
 */
export function buildAlternates(locale: AppLocale, relativePath = '') {
  const cleanedPath = relativePath === '' ? '' : relativePath.startsWith('/') ? relativePath : `/${relativePath}`;
  const canonical = `${SITE_URL}/${locale}${cleanedPath}`;

  const languages: Record<string, string> = {};
  for (const loc of LOCALES) {
    languages[HREFLANG[loc]] = `${SITE_URL}/${loc}${cleanedPath}`;
  }
  languages['x-default'] = `${SITE_URL}/zh${cleanedPath}`;

  return { canonical, languages };
}
