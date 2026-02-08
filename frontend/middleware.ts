// middleware.ts
import { NextRequest, NextResponse } from 'next/server';

export function middleware(request: NextRequest) {
  // Define protected routes
  const protectedPaths = ['/dashboard', '/tasks'];

  // Public routes that everyone can access
  const publicPaths = ['/', '/login', '/signup'];

  // Check if the current path is a protected route
  const isProtectedPath = protectedPaths.some(path =>
    request.nextUrl.pathname === path ||
    request.nextUrl.pathname.startsWith(path + '/')
  );

  // Check if the current path is a public route
  const isPublicPath = publicPaths.some(path =>
    request.nextUrl.pathname === path ||
    request.nextUrl.pathname.startsWith(path + '/')
  );

  // Since JWT tokens are stored in browser localStorage/sessionStorage and not accessible to server-side middleware,
  // we'll allow the request to proceed and handle authentication in the client-side components
  // However, we can still do some basic protection by checking for a custom header that might indicate auth status

  // For routes that should be protected, we'll let the client-side handle the actual authentication check
  // but we can still redirect if someone lands on login/signup while already authenticated conceptually
  // (this would be handled in client-side components anyway)

  // Add security headers
  const response = NextResponse.next();

  // Basic security headers
  response.headers.set('X-Frame-Options', 'DENY');
  response.headers.set('X-Content-Type-Options', 'nosniff');
  response.headers.set('X-XSS-Protection', '1; mode=block');
  response.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');

  return response;
}

// Apply middleware to all routes except static assets and API routes
export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    {
      source: '/((?!api|_next/static|_next/image|favicon.ico).*)',
      missing: [
        { type: 'header', key: 'next-router-prefetch' },
        { type: 'header', key: 'purpose', value: 'prefetch' },
      ],
    },
  ],
};