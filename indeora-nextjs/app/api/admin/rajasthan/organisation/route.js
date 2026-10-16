import { RajasthanAdminController } from '../../../../../backend/controllers/rajasthanController.js';

export async function GET() {
  return await RajasthanAdminController.getOrganisation();
}

export async function POST(request) {
  return await RajasthanAdminController.updateOrganisation(request);
}
