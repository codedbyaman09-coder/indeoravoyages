import { ParfumsDuSudAdminController } from '../../../../../backend/controllers/parfumsDuSudController.js';

export async function GET() {
  return await ParfumsDuSudAdminController.getHighlights();
}

export async function POST(request) {
  return await ParfumsDuSudAdminController.updateHighlights(request);
}
