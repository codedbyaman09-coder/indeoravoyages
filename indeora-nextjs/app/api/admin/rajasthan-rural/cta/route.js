import { RajasthanRuralAdminController } from '../../../../../backend/controllers/rajasthanRuralController.js';

export async function GET() {
  return await RajasthanRuralAdminController.getCta();
}

export async function POST(request) {
  return await RajasthanRuralAdminController.updateCta(request);
}
