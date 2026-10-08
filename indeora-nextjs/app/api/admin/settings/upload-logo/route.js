import { NextResponse } from 'next/server';
import fs from 'fs/promises';
import path from 'path';
import db from '../../../../../backend/config/database.js';
import { revalidatePath } from 'next/cache';

export async function POST(request) {
  try {
    const formData = await request.formData();
    const file = formData.get('logo');

    if (!file) {
      return NextResponse.json({ success: false, message: 'No file uploaded' }, { status: 400 });
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    // Ensure uploads directory exists
    const uploadDir = path.join(process.cwd(), 'public', 'uploads');
    try {
      await fs.access(uploadDir);
    } catch {
      await fs.mkdir(uploadDir, { recursive: true });
    }

    // Save the file
    const ext = file.name.split('.').pop() || 'png';
    const fileName = `logo-${Date.now()}.${ext}`;
    const filePath = path.join(uploadDir, fileName);
    await fs.writeFile(filePath, buffer);

    const fileUrl = `/uploads/${fileName}`;

    // Update the database
    const connection = await db.getConnection();
    try {
      // Check if setting exists
      const [rows] = await connection.query('SELECT * FROM settings WHERE setting_key = "navbar_logo"');
      if (rows.length > 0) {
        await connection.query('UPDATE settings SET setting_value = ? WHERE setting_key = "navbar_logo"', [fileUrl]);
      } else {
        await connection.query('INSERT INTO settings (setting_key, setting_value) VALUES ("navbar_logo", ?)', [fileUrl]);
      }
    } finally {
      connection.release();
    }

    // Revalidate frontend
    try {
      revalidatePath('/', 'layout');
    } catch (e) {
      console.error('Revalidation error:', e);
    }

    return NextResponse.json({ success: true, url: fileUrl });
  } catch (error) {
    console.error('Upload Error:', error);
    return NextResponse.json({ success: false, message: 'Server error during upload' }, { status: 500 });
  }
}
