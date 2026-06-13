import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { getTokenFromRequest } from './lib/jwt';
import { verifyToken } from './lib/jwt-edge';

const publicPaths = [
  '/api/auth/login',
  '/api/auth/register',
  '/api/technicians/register',
  '/api/properties',
  '/api/properties/',
  '/api/services/public',
  '/api/technicians/public',
  '/api/chatbot',
  '/api/contact',
  '/properties',
  '/services',
  '/auth/login',
  '/auth/register',
  '/auth/technician',
  '/_next',
  '/images',
  '/uploads',
  '/favicon.ico',
];

function isPublicPath(pathname: string): boolean {
  return publicPaths.some(p => pathname.startsWith(p) || pathname === p);
}

function addCorsHeaders(response: NextResponse, origin: string | null): NextResponse {
  if (origin) {
    response.headers.set('Access-Control-Allow-Origin', origin);
    response.headers.set('Access-Control-Allow-Methods', 'GET, POST, PUT, PATCH, DELETE, OPTIONS');
    response.headers.set('Access-Control-Allow-Headers', 'Content-Type, Authorization');
    response.headers.set('Access-Control-Allow-Credentials', 'true');
  }
  return response;
}

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const origin = request.headers.get('origin');

  if (request.method === 'OPTIONS' && pathname.startsWith('/api/')) {
    return addCorsHeaders(NextResponse.json({}, { status: 204 }), origin);
  }

  const protectedDashboard = pathname.startsWith('/dashboard/') || pathname.startsWith('/api/admin/') || pathname.startsWith('/api/client/');

  if (!isPublicPath(pathname) || protectedDashboard) {
    if (pathname.startsWith('/dashboard') || pathname.startsWith('/api/admin') || pathname.startsWith('/api/client')) {
      const token = getTokenFromRequest(request);
      if (!token) {
        const redirectResponse = NextResponse.redirect(new URL('/auth/login', request.url));
        return pathname.startsWith('/api/') ? addCorsHeaders(redirectResponse, origin) : redirectResponse;
      }
      const user = await verifyToken(token);
      if (!user) {
        const redirectResponse = NextResponse.redirect(new URL('/auth/login', request.url));
        return pathname.startsWith('/api/') ? addCorsHeaders(redirectResponse, origin) : redirectResponse;
      }
      if (pathname.startsWith('/api/admin') && user.role !== 'ADMIN') {
        return addCorsHeaders(NextResponse.json({ error: 'Forbidden' }, { status: 403 }), origin);
      }
      if (pathname.startsWith('/dashboard/admin') && user.role !== 'ADMIN') {
        return NextResponse.redirect(new URL('/dashboard/client', request.url));
      }
    }
  }

  const response = NextResponse.next();
  return pathname.startsWith('/api/') ? addCorsHeaders(response, origin) : response;
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
};
