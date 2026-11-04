import { LadakhRouteAdminController } from '../../../../../backend/controllers/ladakhEssentielController.js';

export async function GET() {
  return await LadakhRouteAdminController.getChaptersTheme();
}

export async function POST(request) {
  return await LadakhRouteAdminController.updateChaptersTheme(request);
}
