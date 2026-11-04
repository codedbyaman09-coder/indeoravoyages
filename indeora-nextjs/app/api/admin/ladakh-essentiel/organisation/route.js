import { LadakhRouteAdminController } from '../../../../../backend/controllers/ladakhEssentielController.js';

export async function GET() {
  return await LadakhRouteAdminController.getOrganisation();
}

export async function POST(request) {
  return await LadakhRouteAdminController.updateOrganisation(request);
}
