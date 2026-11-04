import { RajasthanRuralAdminController } from '../../../../../backend/controllers/rajasthanRuralController.js';

export async function GET() {
  return await RajasthanRuralAdminController.getChapters();
}

export async function POST(request) {
  return await RajasthanRuralAdminController.updateChapters(request);
}
