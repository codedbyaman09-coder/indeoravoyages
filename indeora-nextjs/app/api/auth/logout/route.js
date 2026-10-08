import { NextResponse } from 'next/server';

export async function POST() {
  const cookieName = process.env.COOKIE_NAME || 'admin_token';
  const response = NextResponse.json({ success: true, message: 'Logged out' });

  response.cookies.set(cookieName, '', {
    httpOnly: true,
    expires: new Date(0),
    path: '/'
  });

  return response;
}
