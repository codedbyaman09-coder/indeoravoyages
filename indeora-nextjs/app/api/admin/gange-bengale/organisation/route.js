import { GangeBengaleAdminController } from '../../../../../backend/controllers/gangeBengaleController.js';

export async function GET() {
  return await GangeBengaleAdminController.getOrganisation();
}

export async function POST(request) {
  return await GangeBengaleAdminController.updateOrganisation(request);
}
