import { LadakhRouteAdminController } from '../../../../../backend/controllers/ladakhRouteController.js';

export async function GET() {
  return await LadakhRouteAdminController.getRelatedJourneysTheme();
}

export async function POST(request) {
  return await LadakhRouteAdminController.updateRelatedJourneysTheme(request);
}
