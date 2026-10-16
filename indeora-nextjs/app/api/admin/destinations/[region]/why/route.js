import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import DestinationWhy from '../../../../../../backend/models/DestinationWhy.js';

export async function GET(request, { params }) {
  try {
    const resolvedParams = await params;
    const region = resolvedParams?.region;
    if (!region) {
      return NextResponse.json({ success: false, message: 'Region is required' }, { status: 400 });
    }

    await DestinationWhy.initializeTable();
    const why = await DestinationWhy.getByRegion(region);
    return NextResponse.json({ success: true, data: why });
  } catch (error) {
    console.error('Failed to fetch destination why:', error);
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
    const { why } = body;
    
    if (!why) {
      return NextResponse.json({ success: false, message: 'Why object is required' }, { status: 400 });
    }

    await DestinationWhy.initializeTable();
    await DestinationWhy.saveWhy(region, why);

    try {
      revalidatePath('/', 'layout');
    } catch (e) {
      console.error('Revalidation failed:', e);
    }

    return NextResponse.json({ success: true, message: 'Why section saved successfully' });
  } catch (error) {
    console.error('Failed to save destination why:', error);
    return NextResponse.json({ success: false, message: 'Server Error' }, { status: 500 });
  }
}
