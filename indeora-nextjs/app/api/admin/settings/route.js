import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import Setting from '../../../../backend/models/Setting.js';

export async function GET(request) {
  try {
    const url = new URL(request.url);
    const key = url.searchParams.get('key');

    if (!key) {
      const allSettings = await Setting.getAll();
      return NextResponse.json(allSettings);
    }

    const value = await Setting.getByKey(key);
    return NextResponse.json({ success: true, data: value, value: value });
  } catch (error) {
    console.error('Failed to fetch setting:', error);
    return NextResponse.json({ success: false, message: 'Server Error' }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    const { key, value } = body;
    
    if (!key || value === undefined) {
      return NextResponse.json({ success: false, message: 'Key and Value are required' }, { status: 400 });
    }

    const updated = await Setting.update(key, value);

    // Revalidate frontend cache
    try {
      if (key && key.startsWith('page_inde_du_sud')) {
        revalidatePath('/inde-du-sud');
      } else if (key && key.startsWith('page_inde_du_nord')) {
        revalidatePath('/inde-du-nord');
      } else if (key && key.startsWith('page_')) {
        const parts = key.split('_');
        if (parts.length >= 2) {
          revalidatePath(`/destination-${parts[1]}`);
        }
      }
      revalidatePath('/', 'layout');
    } catch (e) {
      console.error('Revalidation failed:', e);
    }

    return NextResponse.json({ success: true, data: { key, value } });
  } catch (error) {
    console.error('Failed to save setting:', error);
    return NextResponse.json({ success: false, message: 'Server Error' }, { status: 500 });
  }
}
