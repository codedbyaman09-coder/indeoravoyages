import { NextResponse } from 'next/server';
import DestinationGuide from '../../../../../backend/models/DestinationGuide.js';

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
