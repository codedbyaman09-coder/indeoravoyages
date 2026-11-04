import { LadakhRouteAdminController } from '../../../../../backend/controllers/ladakhEssentielController.js';

export async function GET() {
  return await LadakhRouteAdminController.getHighlightsTheme();
}

export async function POST(request) {
  return await LadakhRouteAdminController.updateHighlightsTheme(request);
}
