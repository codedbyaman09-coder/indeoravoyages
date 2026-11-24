import { RencontresArtisansAdminController } from '../../../../../backend/controllers/rencontres-artisans.js';

export async function GET() {
  return RencontresArtisansAdminController.getWhy();
}

export async function POST(request) {
  return RencontresArtisansAdminController.updateWhy(request);
}

