import { LadakhRouteAdminController } from '../../../../../backend/controllers/ladakhRouteController.js';

export async function GET() {
  return await LadakhRouteAdminController.getWhyIndeoraTheme();
}

export async function POST(request) {
  return await LadakhRouteAdminController.updateWhyIndeoraTheme(request);
}
