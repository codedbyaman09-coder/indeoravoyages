import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import DestinationGuide from '../../../../../../backend/models/DestinationGuide.js';

export async function GET(request, { params }) {
  try {
    const { region } = await params;
    if (!region) {
      return NextResponse.json({ success: false, message: 'Region is required' }, { status: 400 });
    }

    const guideData = await DestinationGuide.getByRegion(region);
    const heroData = await DestinationGuide.getHeroByRegion(region);

    return NextResponse.json({ success: true, data: { guideData, heroData } });
  } catch (error) {
    console.error('Failed to fetch destination guide:', error);
    return NextResponse.json({ success: false, message: 'Server Error' }, { status: 500 });
  }
}

export async function POST(request, { params }) {
  try {
    const { region } = await params;
    if (!region) {
      return NextResponse.json({ success: false, message: 'Region is required' }, { status: 400 });
    }

    const body = await request.json();
    const { guideData, heroData } = body;

    if (guideData) {
      await DestinationGuide.saveGuide(region, guideData);
    }

    if (heroData) {
      await DestinationGuide.saveHero(region, heroData);
    }

    // Revalidate destination page and layout
    try {
      revalidatePath(`/destination-${region}`);
      revalidatePath('/', 'layout');
    } catch (e) {
      console.error('Revalidation failed:', e);
    }

    return NextResponse.json({ success: true, message: 'Destination guide saved successfully' });
  } catch (error) {
    console.error('Failed to save destination guide:', error);
    return NextResponse.json({ success: false, message: error.message || 'Server Error' }, { status: 500 });
  }
}
