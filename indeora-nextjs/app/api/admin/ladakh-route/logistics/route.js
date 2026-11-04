import { LadakhRouteAdminController } from '../../../../../backend/controllers/ladakhRouteController.js';

export async function GET() {
  return await LadakhRouteAdminController.getLogistics();
}

export async function POST(request) {
  return await LadakhRouteAdminController.updateLogistics(request);
}
