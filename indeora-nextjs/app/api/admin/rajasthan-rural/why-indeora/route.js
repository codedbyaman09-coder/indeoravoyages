import { RajasthanRuralAdminController } from '../../../../../backend/controllers/rajasthanRuralController.js';

export async function GET() {
  return await RajasthanRuralAdminController.getWhyIndeora();
}

export async function POST(request) {
  return await RajasthanRuralAdminController.updateWhyIndeora(request);
}
