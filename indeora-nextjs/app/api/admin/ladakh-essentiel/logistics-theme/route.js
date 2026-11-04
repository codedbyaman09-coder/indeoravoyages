import { LadakhRouteAdminController } from '../../../../../backend/controllers/ladakhEssentielController.js';

export async function GET() {
  return await LadakhRouteAdminController.getLogisticsTheme();
}

export async function POST(request) {
  return await LadakhRouteAdminController.updateLogisticsTheme(request);
}
