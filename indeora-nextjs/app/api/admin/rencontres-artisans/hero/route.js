import { RencontresArtisansAdminController } from '../../../../../backend/controllers/rencontres-artisans.js';

export async function GET() {
  return RencontresArtisansAdminController.getHero();
}

export async function POST(request) {
  return RencontresArtisansAdminController.updateHero(request);
}

