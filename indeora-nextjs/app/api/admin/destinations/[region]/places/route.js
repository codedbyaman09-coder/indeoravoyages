import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import DestinationPlace from '../../../../../../backend/models/DestinationPlace.js';

export async function GET(request, { params }) {
  try {
    const resolvedParams = await params;
    const region = resolvedParams?.region;
    if (!region) {
      return NextResponse.json({ success: false, message: 'Region is required' }, { status: 400 });
    }

    // Ensure table exists (in production, use a proper migration script)
    await DestinationPlace.initializeTable();

    const places = await DestinationPlace.getByRegion(region);
    return NextResponse.json({ success: true, data: places });
  } catch (error) {
    console.error('Failed to fetch destination places:', error);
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
    const { places } = body;
    
    if (!places || !Array.isArray(places)) {
      return NextResponse.json({ success: false, message: 'Places array is required' }, { status: 400 });
    }

    await DestinationPlace.initializeTable();
    await DestinationPlace.savePlaces(region, places);

    // Revalidate frontend cache
    try {
      revalidatePath('/', 'layout');
    } catch (e) {
      console.error('Revalidation failed:', e);
    }

    return NextResponse.json({ success: true, message: 'Places saved successfully' });
  } catch (error) {
    console.error('Failed to save destination places:', error);
    return NextResponse.json({ success: false, message: 'Server Error' }, { status: 500 });
  }
}
