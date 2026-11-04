import { LadakhRouteAdminController } from '../../../../../backend/controllers/ladakhEssentielController.js';

export async function GET() {
  return await LadakhRouteAdminController.getFactsTheme();
}

export async function POST(request) {
  return await LadakhRouteAdminController.updateFactsTheme(request);
}
