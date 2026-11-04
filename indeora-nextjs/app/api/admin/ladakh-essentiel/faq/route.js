import { LadakhRouteAdminController } from '../../../../../backend/controllers/ladakhEssentielController.js';

export async function GET() {
  return await LadakhRouteAdminController.getFaq();
}

export async function POST(request) {
  return await LadakhRouteAdminController.updateFaq(request);
}
