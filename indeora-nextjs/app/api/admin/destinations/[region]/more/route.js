import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import DestinationMore from '../../../../../../backend/models/DestinationMore.js';

export async function GET(request, { params }) {
  try {
    const resolvedParams = await params;
    const region = resolvedParams?.region;
    if (!region) {
      return NextResponse.json({ success: false, message: 'Region is required' }, { status: 400 });
    }

    await DestinationMore.initializeTable();
    const more = await DestinationMore.getByRegion(region);
    return NextResponse.json({ success: true, data: more });
  } catch (error) {
    console.error('Failed to fetch destination more data:', error);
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
    const { more } = body;
    
    if (!more) {
      return NextResponse.json({ success: false, message: 'More object is required' }, { status: 400 });
    }

    await DestinationMore.initializeTable();
    await DestinationMore.saveMore(region, more);

    try {
      revalidatePath('/', 'layout');
    } catch (e) {
      console.error('Revalidation failed:', e);
    }

    return NextResponse.json({ success: true, message: 'More section saved successfully' });
  } catch (error) {
    console.error('Failed to save destination more section:', error);
    return NextResponse.json({ success: false, message: 'Server Error' }, { status: 500 });
  }
}
