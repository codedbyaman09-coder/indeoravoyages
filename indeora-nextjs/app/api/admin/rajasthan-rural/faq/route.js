import { RajasthanRuralAdminController } from '../../../../../backend/controllers/rajasthanRuralController.js';

export async function GET() {
  return await RajasthanRuralAdminController.getFaq();
}

export async function POST(request) {
  return await RajasthanRuralAdminController.updateFaq(request);
}
