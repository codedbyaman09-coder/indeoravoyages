import { GangeBengaleAdminController } from '../../../../../backend/controllers/gangeBengaleController.js';

export async function GET() {
  return await GangeBengaleAdminController.getOrganisationTheme();
}

export async function POST(request) {
  return await GangeBengaleAdminController.updateOrganisationTheme(request);
}
