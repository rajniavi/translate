import { NextResponse } from 'next/server';

export function middleware(request) {
  const { pathname } = request.nextUrl;

  // Skip API routes, static files
  if (pathname.startsWith('/_next') || pathname.includes('.')) return;

  const segments = pathname.split('/');
  const locale = segments[1];

  if (!['en', 'hi'].includes(locale)) {
    return NextResponse.redirect(new URL(`/en${pathname}`, request.url));
  }
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
};
