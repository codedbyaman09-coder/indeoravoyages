import { NextResponse } from 'next/server';
import fs from 'fs/promises';
import path from 'path';

export async function DELETE(request, { params }) {
  try {
    const { fileName } = params;
    
    if (!fileName) {
      return NextResponse.json({ success: false, message: 'Filename required' }, { status: 400 });
    }

    const filePath = path.join(process.cwd(), 'public', 'uploads', 'gallery', fileName);
    
    // Check if file exists to prevent errors
    try {
      await fs.access(filePath);
    } catch {
      return NextResponse.json({ success: false, message: 'File not found' }, { status: 404 });
    }

    await fs.unlink(filePath);

    return NextResponse.json({ success: true, message: 'File deleted successfully' });
  } catch (error) {
    console.error('Gallery DELETE Error:', error);
    return NextResponse.json({ success: false, message: 'Server error' }, { status: 500 });
  }
}
