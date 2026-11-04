import { LadakhRouteAdminController } from '../../../../../backend/controllers/ladakhEssentielController.js';

export async function GET() {
  return await LadakhRouteAdminController.getHighlights();
}

export async function POST(request) {
  return await LadakhRouteAdminController.updateHighlights(request);
}
