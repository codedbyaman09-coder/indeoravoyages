import { VoyagesAdminController } from '../../../../../backend/controllers/voyagesController.js';

export async function GET() {
  return await VoyagesAdminController.getHero();
}

export async function POST(request) {
  return await VoyagesAdminController.updateHero(request);
}
