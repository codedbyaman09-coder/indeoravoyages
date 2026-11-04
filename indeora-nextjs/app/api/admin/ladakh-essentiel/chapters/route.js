import { LadakhRouteAdminController } from '../../../../../backend/controllers/ladakhEssentielController.js';

export async function GET() {
  return await LadakhRouteAdminController.getChapters();
}

export async function POST(request) {
  return await LadakhRouteAdminController.updateChapters(request);
}
