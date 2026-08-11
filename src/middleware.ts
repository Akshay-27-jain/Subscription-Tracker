import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Protect all /dashboard routes with server-side session cookie verification
  if (pathname.startsWith('/dashboard')) {
    const sessionCookie = request.cookies.get('subtrack_session');

    // If unverified / no session cookie, execute server-side redirect to /sign-in
    if (!sessionCookie || !sessionCookie.value) {
      const signInUrl = new URL('/sign-in', request.url);
      signInUrl.searchParams.set('verified', 'false');
      signInUrl.searchParams.set('redirect', pathname);
      return NextResponse.redirect(signInUrl);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/dashboard/:path*'],
};
