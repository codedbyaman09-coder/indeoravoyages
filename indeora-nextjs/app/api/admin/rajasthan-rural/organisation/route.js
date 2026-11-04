import { RajasthanRuralAdminController } from '../../../../../backend/controllers/rajasthanRuralController.js';

export async function GET() {
  return await RajasthanRuralAdminController.getOrganisation();
}

export async function POST(request) {
  return await RajasthanRuralAdminController.updateOrganisation(request);
}
