import { RajasthanRuralAdminController } from '../../../../../backend/controllers/rajasthanRuralController.js';

export async function GET() {
  return await RajasthanRuralAdminController.getOrganisationTheme();
}

export async function POST(request) {
  return await RajasthanRuralAdminController.updateOrganisationTheme(request);
}
