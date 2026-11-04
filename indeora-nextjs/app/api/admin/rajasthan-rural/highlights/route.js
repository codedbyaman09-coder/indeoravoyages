import { RajasthanRuralAdminController } from '../../../../../backend/controllers/rajasthanRuralController.js';

export async function GET() {
  return await RajasthanRuralAdminController.getHighlights();
}

export async function POST(request) {
  return await RajasthanRuralAdminController.updateHighlights(request);
}
