import { LadakhRouteAdminController } from '../../../../../backend/controllers/ladakhEssentielController.js';

export async function GET() {
  return await LadakhRouteAdminController.getFilVoyage();
}

export async function POST(request) {
  return await LadakhRouteAdminController.updateFilVoyage(request);
}
