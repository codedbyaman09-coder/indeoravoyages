import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import DestinationCta from '../../../../../../backend/models/DestinationCta.js';

export async function GET(request, { params }) {
  try {
    const resolvedParams = await params;
    const region = resolvedParams?.region;
    if (!region) {
      return NextResponse.json({ success: false, message: 'Region is required' }, { status: 400 });
    }

    await DestinationCta.initializeTable();
    const cta = await DestinationCta.getByRegion(region);
    return NextResponse.json({ success: true, data: cta });
  } catch (error) {
    console.error('Failed to fetch destination CTA:', error);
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
    const { cta } = body;
    
    if (!cta) {
      return NextResponse.json({ success: false, message: 'CTA object is required' }, { status: 400 });
    }

    await DestinationCta.initializeTable();
    await DestinationCta.saveCta(region, cta);

    try {
      revalidatePath('/', 'layout');
    } catch (e) {
      console.error('Revalidation failed:', e);
    }

    return NextResponse.json({ success: true, message: 'CTA saved successfully' });
  } catch (error) {
    console.error('Failed to save destination CTA:', error);
    return NextResponse.json({ success: false, message: 'Server Error' }, { status: 500 });
  }
}
