import { LadakhRouteAdminController } from '../../../../../backend/controllers/ladakhEssentielController.js';

export async function GET() {
  return await LadakhRouteAdminController.getCtaTheme();
}

export async function POST(request) {
  return await LadakhRouteAdminController.updateCtaTheme(request);
}
