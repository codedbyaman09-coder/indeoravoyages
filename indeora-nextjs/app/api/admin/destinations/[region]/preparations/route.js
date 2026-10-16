import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import DestinationPreparation from '../../../../../../backend/models/DestinationPreparation.js';

export async function GET(request, { params }) {
  try {
    const resolvedParams = await params;
    const region = resolvedParams?.region;
    if (!region) {
      return NextResponse.json({ success: false, message: 'Region is required' }, { status: 400 });
    }

    await DestinationPreparation.initializeTable();
    const preparation = await DestinationPreparation.getByRegion(region);
    return NextResponse.json({ success: true, data: preparation });
  } catch (error) {
    console.error('Failed to fetch destination preparation:', error);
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
    const { preparation } = body;
    
    if (!preparation) {
      return NextResponse.json({ success: false, message: 'Preparation object is required' }, { status: 400 });
    }

    await DestinationPreparation.initializeTable();
    await DestinationPreparation.savePreparation(region, preparation);

    try {
      revalidatePath('/', 'layout');
    } catch (e) {
      console.error('Revalidation failed:', e);
    }

    return NextResponse.json({ success: true, message: 'Preparation saved successfully' });
  } catch (error) {
    console.error('Failed to save destination preparation:', error);
    return NextResponse.json({ success: false, message: 'Server Error' }, { status: 500 });
  }
}
