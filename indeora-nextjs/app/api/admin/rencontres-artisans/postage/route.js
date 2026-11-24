import { RencontresArtisansAdminController } from '../../../../../backend/controllers/rencontres-artisans.js';

export async function GET() {
  return RencontresArtisansAdminController.getPostage();
}

export async function POST(request) {
  return RencontresArtisansAdminController.updatePostage(request);
}

