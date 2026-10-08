import { NextResponse } from 'next/server';
import { jwtVerify } from 'jose';

const getSecretKey = () => {
  const secret = process.env.JWT_SECRET || 'CHANGE_THIS_TO_A_SECURE_SECRET';
  return new TextEncoder().encode(secret);
};

export async function middleware(request) {
  const { pathname } = request.nextUrl;
  
  // Protect all /admin routes EXCEPT /admin/login (and protect /api/admin)
  if ((pathname.startsWith('/admin') && pathname !== '/admin/login') || pathname.startsWith('/api/admin')) {
    const cookieName = process.env.COOKIE_NAME || 'admin_token';
    const token = request.cookies.get(cookieName)?.value;

    if (!token) {
      if (pathname.startsWith('/api/')) {
        return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });
      }
      return NextResponse.redirect(new URL('/admin/login', request.url));
    }

    try {
      // Verify token
      const { payload } = await jwtVerify(token, getSecretKey());
      
      // If valid, allow request to continue.
      // We can also check role here if necessary.
      if (payload.role !== 'admin' && payload.role !== 'superadmin') {
         if (pathname.startsWith('/api/')) {
           return NextResponse.json({ success: false, message: 'Forbidden' }, { status: 403 });
         }
         return NextResponse.redirect(new URL('/admin/login', request.url));
      }

    } catch (error) {
      // Token is invalid or expired
      if (pathname.startsWith('/api/')) {
        return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });
      }
      return NextResponse.redirect(new URL('/admin/login', request.url));
    }
  }

  // If already logged in, do not show login page
  if (pathname === '/admin/login') {
    const cookieName = process.env.COOKIE_NAME || 'admin_token';
    const token = request.cookies.get(cookieName)?.value;

    if (token) {
      try {
        await jwtVerify(token, getSecretKey());
        return NextResponse.redirect(new URL('/admin', request.url));
      } catch (error) {
        // Token invalid, allow to login page
      }
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/admin/:path*', '/admin', '/api/admin/:path*'],
};
