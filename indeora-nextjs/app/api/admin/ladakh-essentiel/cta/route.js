import { LadakhRouteAdminController } from '../../../../../backend/controllers/ladakhEssentielController.js';

export async function GET() {
  return await LadakhRouteAdminController.getCta();
}

export async function POST(request) {
  return await LadakhRouteAdminController.updateCta(request);
}
