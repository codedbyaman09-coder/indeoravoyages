import { NextResponse } from 'next/server';
import NavbarLink from '../../../../../backend/models/NavbarLink.js';

export async function PUT(request, context) {
  try {
    const params = await context.params;
    const id = params.id;
    const body = await request.json();
    
    const updated = await NavbarLink.update(id, body);
    
    if (updated) {
      return NextResponse.json({ success: true, message: 'Updated successfully' });
    }
    return NextResponse.json({ success: false, message: 'Not found' }, { status: 404 });
  } catch (error) {
    console.error('Failed to update navbar link:', error);
    return NextResponse.json({ success: false, message: 'Server Error' }, { status: 500 });
  }
}

export async function DELETE(request, context) {
  try {
    const params = await context.params;
    const id = params.id;
    
    const deleted = await NavbarLink.delete(id);
    
    if (deleted) {
      return NextResponse.json({ success: true, message: 'Deleted successfully' });
    }
    return NextResponse.json({ success: false, message: 'Not found' }, { status: 404 });
  } catch (error) {
    console.error('Failed to delete navbar link:', error);
    return NextResponse.json({ success: false, message: 'Server Error' }, { status: 500 });
  }
}
