import { RajasthanRuralAdminController } from '../../../../../backend/controllers/rajasthanRuralController.js';

export async function GET() {
  return await RajasthanRuralAdminController.getFacts();
}

export async function POST(request) {
  return await RajasthanRuralAdminController.updateFacts(request);
}
