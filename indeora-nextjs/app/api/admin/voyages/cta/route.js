import { NextResponse } from 'next/server';
import { VoyagesAdminController } from '../../../../../backend/controllers/voyagesController.js';

export async function GET() {
  return VoyagesAdminController.getCta();
}

export async function POST(request) {
  return VoyagesAdminController.updateCta(request);
}

