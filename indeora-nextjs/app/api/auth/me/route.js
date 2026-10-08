import { NextResponse } from 'next/server';
import { verifyToken } from '../../../../backend/utils/jwt.js';
import Admin from '../../../../backend/models/Admin.js';

export async function GET(request) {
  const cookieName = process.env.COOKIE_NAME || 'admin_token';
  const token = request.cookies.get(cookieName)?.value;

  if (!token) {
    return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });
  }

  const payload = await verifyToken(token);

  if (!payload) {
    return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });
  }

  const admin = await Admin.findById(payload.id);

  if (!admin || admin.status !== 'active') {
    return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });
  }

  return NextResponse.json({
    success: true,
    user: {
      id: admin.id,
      name: admin.name,
      email: admin.email,
      role: admin.role
    }
  });
}
