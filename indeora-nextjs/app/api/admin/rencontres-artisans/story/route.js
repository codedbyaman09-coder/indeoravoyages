import { RencontresArtisansAdminController } from '../../../../../backend/controllers/rencontres-artisans.js';

export async function GET() {
  return RencontresArtisansAdminController.getStory();
}

export async function POST(request) {
  return RencontresArtisansAdminController.updateStory(request);
}

