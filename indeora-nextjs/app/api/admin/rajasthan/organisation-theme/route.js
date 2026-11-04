import { RajasthanAdminController } from '../../../../../backend/controllers/rajasthanController.js';

export async function GET() {
  return await RajasthanAdminController.getOrganisationTheme();
}

export async function POST(request) {
  return await RajasthanAdminController.updateOrganisationTheme(request);
}
