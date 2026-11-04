import { ParfumsDuSudAdminController } from '../../../../../backend/controllers/parfumsDuSudController.js';

export async function GET() {
  return await ParfumsDuSudAdminController.getOrganisation();
}

export async function POST(request) {
  return await ParfumsDuSudAdminController.updateOrganisation(request);
}
