import { NextResponse } from 'next/server';
import NavbarLink from '../../../../backend/models/NavbarLink.js';

export async function GET() {
  try {
    const links = await NavbarLink.getAll();
    return NextResponse.json({ success: true, data: links });
  } catch (error) {
    console.error('Failed to fetch navbar links:', error);
    return NextResponse.json({ success: false, message: 'Server Error' }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    const { label, url, position, is_button, order_index, status, category } = body;
    
    if (!label || !url) {
      return NextResponse.json({ success: false, message: 'Label and URL are required' }, { status: 400 });
    }

    const insertId = await NavbarLink.create({
      label,
      url,
      position,
      is_button,
      order_index,
      status,
      category
    });

    return NextResponse.json({ success: true, data: { id: insertId, ...body } }, { status: 201 });
  } catch (error) {
    console.error('Failed to create navbar link:', error);
    return NextResponse.json({ success: false, message: 'Server Error' }, { status: 500 });
  }
}
