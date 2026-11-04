import { LadakhRouteAdminController } from '../../../../../backend/controllers/ladakhRouteController.js';

export async function GET() {
  return await LadakhRouteAdminController.getWhyIndeora();
}

export async function POST(request) {
  return await LadakhRouteAdminController.updateWhyIndeora(request);
}
