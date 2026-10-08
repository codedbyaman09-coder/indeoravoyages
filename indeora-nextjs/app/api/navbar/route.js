import { NextResponse } from 'next/server';
import db from '../../../backend/config/database.js';

export async function GET() {
  try {
    const [links] = await db.query('SELECT * FROM navbar_links WHERE status = "active" ORDER BY order_index ASC');
    const [settings] = await db.query('SELECT * FROM settings WHERE setting_key IN ("navbar_logo", "navbar_theme")');
    
    let logoUrl = '/indeora-logo.png';
    let theme = null;

    settings.forEach(s => {
      if (s.setting_key === 'navbar_logo' && s.setting_value) logoUrl = s.setting_value;
      if (s.setting_key === 'navbar_theme' && s.setting_value) theme = s.setting_value;
    });

    return NextResponse.json({
      success: true,
      logoUrl,
      theme,
      links: links || [],
    });
  } catch (error) {
    console.error('Error fetching public navbar data:', error);
    return NextResponse.json({ success: false, message: 'Server Error' }, { status: 500 });
  }
}
