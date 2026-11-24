import { RencontresArtisansAdminController } from '../../../../../backend/controllers/rencontres-artisans.js';

export async function GET() {
  return RencontresArtisansAdminController.getCta();
}

export async function POST(request) {
  return RencontresArtisansAdminController.updateCta(request);
}

