import { LadakhRouteAdminController } from '../../../../../backend/controllers/ladakhRouteController.js';

export async function GET() {
  return await LadakhRouteAdminController.getChaptersTheme();
}

export async function POST(request) {
  return await LadakhRouteAdminController.updateChaptersTheme(request);
}
