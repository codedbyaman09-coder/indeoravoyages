import { ParfumsDuSudAdminController } from '../../../../../backend/controllers/parfumsDuSudController.js';

export async function GET() {
  return await ParfumsDuSudAdminController.getHighlightsTheme();
}

export async function POST(request) {
  return await ParfumsDuSudAdminController.updateHighlightsTheme(request);
}
