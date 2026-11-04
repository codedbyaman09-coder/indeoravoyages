import { LadakhRouteAdminController } from '../../../../../backend/controllers/ladakhEssentielController.js';

export async function GET() {
  return await LadakhRouteAdminController.getHero();
}

export async function POST(request) {
  return await LadakhRouteAdminController.updateHero(request);
}
