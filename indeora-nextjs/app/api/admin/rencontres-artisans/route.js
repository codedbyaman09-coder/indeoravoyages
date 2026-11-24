import { RencontresArtisansAdminController } from '../../../../backend/controllers/rencontres-artisans.js';

export async function GET() {
  return RencontresArtisansAdminController.getAll();
}

