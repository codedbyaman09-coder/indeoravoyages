import { LadakhRouteAdminController } from '../../../../../backend/controllers/ladakhRouteController.js';

export async function GET() {
  return await LadakhRouteAdminController.getFilVoyageTheme();
}

export async function POST(request) {
  return await LadakhRouteAdminController.updateFilVoyageTheme(request);
}
