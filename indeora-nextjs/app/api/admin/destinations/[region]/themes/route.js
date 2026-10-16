import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import DestinationTheme from '../../../../../../backend/models/DestinationTheme.js';

export async function GET(request, { params }) {
  try {
    const resolvedParams = await params;
    const region = resolvedParams?.region;
    if (!region) {
      return NextResponse.json({ success: false, message: 'Region is required' }, { status: 400 });
    }

    await DestinationTheme.initializeTable();
    const themes = await DestinationTheme.getByRegion(region);
    return NextResponse.json({ success: true, data: themes });
  } catch (error) {
    console.error('Failed to fetch destination themes:', error);
    return NextResponse.json({ success: false, message: 'Server Error' }, { status: 500 });
  }
}

export async function POST(request, { params }) {
  try {
    const resolvedParams = await params;
    const region = resolvedParams?.region;
    if (!region) {
      return NextResponse.json({ success: false, message: 'Region is required' }, { status: 400 });
    }

    const body = await request.json();
    const { themes } = body;
    
    if (!themes || !Array.isArray(themes)) {
      return NextResponse.json({ success: false, message: 'Themes array is required' }, { status: 400 });
    }

    await DestinationTheme.initializeTable();
    await DestinationTheme.saveThemes(region, themes);

    try {
      revalidatePath('/', 'layout');
    } catch (e) {
      console.error('Revalidation failed:', e);
    }

    return NextResponse.json({ success: true, message: 'Themes saved successfully' });
  } catch (error) {
    console.error('Failed to save destination themes:', error);
    return NextResponse.json({ success: false, message: 'Server Error' }, { status: 500 });
  }
}
