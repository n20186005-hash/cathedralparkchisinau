import { defineRouting } from 'next-intl/routing';
import { createNavigation } from 'next-intl/navigation';

export const routing = defineRouting({
  locales: ['zh', 'en', 'ro', 'ru'],
  defaultLocale: 'zh',
  alternateLinks: false,
  localePrefix: {
    mode: 'always',
  },
  pathnames: {
    '/': '/',
    '/privacy-policy': '/privacy-policy',
    '/terms-of-service': '/terms-of-service',
    '/cookie-settings': '/cookie-settings',
    '/things-to-do-near-cathedral-park': '/things-to-do-near-cathedral-park',
    '/things-to-do-near-cathedral-park/[slug]': '/things-to-do-near-cathedral-park/[slug]',
    '/parks-in-chisinau': '/parks-in-chisinau',
  },
});

export type Locale = (typeof routing.locales)[number];

export const { Link, redirect, usePathname, useRouter, getPathname } =
  createNavigation(routing);
