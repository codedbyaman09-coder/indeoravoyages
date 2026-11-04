import { LadakhRouteAdminController } from '../../../../../backend/controllers/ladakhRouteController.js';

export async function GET() {
  return await LadakhRouteAdminController.getRythme();
}

export async function POST(request) {
  return await LadakhRouteAdminController.updateRythme(request);
}
