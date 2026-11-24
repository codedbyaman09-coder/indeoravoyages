import { RencontresArtisansAdminController } from '../../../../../backend/controllers/rencontres-artisans.js';

export async function GET() {
  return RencontresArtisansAdminController.getHeroTheme();
}

export async function POST(request) {
  return RencontresArtisansAdminController.updateHeroTheme(request);
}

