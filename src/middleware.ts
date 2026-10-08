import { NextRequest, NextResponse } from 'next/server';
import createMiddleware from 'next-intl/middleware';
import { routing } from './i18n/routing';

const intlMiddleware = createMiddleware(routing);

export default function middleware(request: NextRequest) {
  const { nextUrl } = request;
  const host = nextUrl.host;
  const proto = request.headers.get('x-forwarded-proto') || 'https';

  const isProdHost = host.endsWith('cathedralparkchisinau.com');
  const needsWww = isProdHost && !host.startsWith('www.');
  const needsHttps = proto === 'http';

  if (needsWww || needsHttps) {
    const url = nextUrl.clone();
    url.protocol = 'https';
    if (needsWww) {
      url.host = `www.${host}`;
    }
    return NextResponse.redirect(url, 308);
  }

  return intlMiddleware(request);
}

export const config = {
  // Skip all paths that should not be internationalized (API, static assets, files)
  matcher: ['/((?!api|_next|_vercel|.*\\..*).*)'],
};
