import { RajasthanAdminController } from '../../../../../backend/controllers/rajasthanController.js';

export async function GET() {
  return await RajasthanAdminController.getHighlightsTheme();
}

export async function POST(request) {
  return await RajasthanAdminController.updateHighlightsTheme(request);
}
