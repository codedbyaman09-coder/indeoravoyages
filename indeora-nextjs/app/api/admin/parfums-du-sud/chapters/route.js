import { ParfumsDuSudAdminController } from '../../../../../backend/controllers/parfumsDuSudController.js';

export async function GET() {
  return await ParfumsDuSudAdminController.getChapters();
}

export async function POST(request) {
  return await ParfumsDuSudAdminController.updateChapters(request);
}
