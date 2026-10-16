import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import DestinationQuestion from '../../../../../../backend/models/DestinationQuestion.js';

export async function GET(request, { params }) {
  try {
    const resolvedParams = await params;
    const region = resolvedParams?.region;
    if (!region) {
      return NextResponse.json({ success: false, message: 'Region is required' }, { status: 400 });
    }

    await DestinationQuestion.initializeTable();
    const question = await DestinationQuestion.getByRegion(region);
    return NextResponse.json({ success: true, data: question });
  } catch (error) {
    console.error('Failed to fetch destination questions:', error);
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
    const { question } = body;
    
    if (!question) {
      return NextResponse.json({ success: false, message: 'Question object is required' }, { status: 400 });
    }

    await DestinationQuestion.initializeTable();
    await DestinationQuestion.saveQuestion(region, question);

    try {
      revalidatePath('/', 'layout');
    } catch (e) {
      console.error('Revalidation failed:', e);
    }

    return NextResponse.json({ success: true, message: 'Questions saved successfully' });
  } catch (error) {
    console.error('Failed to save destination questions:', error);
    return NextResponse.json({ success: false, message: 'Server Error' }, { status: 500 });
  }
}
