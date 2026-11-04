import { ParfumsDuSudAdminController } from '../../../../../backend/controllers/parfumsDuSudController.js';

export async function GET() {
  return await ParfumsDuSudAdminController.getOrganisationTheme();
}

export async function POST(request) {
  return await ParfumsDuSudAdminController.updateOrganisationTheme(request);
}
