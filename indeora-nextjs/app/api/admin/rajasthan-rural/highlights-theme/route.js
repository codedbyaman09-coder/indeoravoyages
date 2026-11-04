import { RajasthanRuralAdminController } from '../../../../../backend/controllers/rajasthanRuralController.js';

export async function GET() {
  return await RajasthanRuralAdminController.getHighlightsTheme();
}

export async function POST(request) {
  return await RajasthanRuralAdminController.updateHighlightsTheme(request);
}
