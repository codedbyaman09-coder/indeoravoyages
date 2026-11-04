import { ParfumsDuSudAdminController } from '../../../../../backend/controllers/parfumsDuSudController.js';

export async function GET() {
  return await ParfumsDuSudAdminController.getFaqTheme();
}

export async function POST(request) {
  return await ParfumsDuSudAdminController.updateFaqTheme(request);
}
