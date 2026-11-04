import { RajasthanRuralAdminController } from '../../../../../backend/controllers/rajasthanRuralController.js';

export async function GET() {
  return await RajasthanRuralAdminController.getPostage();
}

export async function POST(request) {
  return await RajasthanRuralAdminController.updatePostage(request);
}
