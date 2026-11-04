import { LadakhRouteAdminController } from '../../../../../backend/controllers/ladakhEssentielController.js';

export async function GET() {
  return await LadakhRouteAdminController.getFacts();
}

export async function POST(request) {
  return await LadakhRouteAdminController.updateFacts(request);
}
