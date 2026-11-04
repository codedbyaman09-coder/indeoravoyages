import { LadakhRouteAdminController } from '../../../../../backend/controllers/ladakhRouteController.js';

export async function GET() {
  return await LadakhRouteAdminController.getRythmeTheme();
}

export async function POST(request) {
  return await LadakhRouteAdminController.updateRythmeTheme(request);
}
