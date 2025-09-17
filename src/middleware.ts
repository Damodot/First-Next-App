import { NextRequest, NextResponse } from 'next/server';

// Define protected routes
const protectedRoutes = ['/dashboard', '/products', '/home'];

export function middleware(req: NextRequest) {
  const path = req.nextUrl.pathname;

  // Skip middleware for non-protected routes
  if (!protectedRoutes.some(route => path.startsWith(route))) {
    return NextResponse.next();
  }

  // Get token from cookies
  const token = req.cookies.get('auth_token')?.value;

  if (!token) {
    // Redirect to login if no token
    const loginUrl = new URL('/login', req.url);
    return NextResponse.redirect(loginUrl);
  }

  // ✅ Always return next if token exists
  return NextResponse.next();
}

export const config = {
  matcher: [
    '/dashboard',
    '/dashboard/:path*',
    '/home',
    '/home/:path*',
    '/products',
    '/products/:path*',
  ],
};
