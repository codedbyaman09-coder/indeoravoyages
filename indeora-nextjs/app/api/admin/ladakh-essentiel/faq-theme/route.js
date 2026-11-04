import { LadakhRouteAdminController } from '../../../../../backend/controllers/ladakhEssentielController.js';

export async function GET() {
  return await LadakhRouteAdminController.getFaqTheme();
}

export async function POST(request) {
  return await LadakhRouteAdminController.updateFaqTheme(request);
}
