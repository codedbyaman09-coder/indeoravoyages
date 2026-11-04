import { LadakhRouteAdminController } from '../../../../../backend/controllers/ladakhEssentielController.js';

export async function GET() {
  return await LadakhRouteAdminController.getOrganisationTheme();
}

export async function POST(request) {
  return await LadakhRouteAdminController.updateOrganisationTheme(request);
}
