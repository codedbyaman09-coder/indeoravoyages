import { ParfumsDuSudAdminController } from '../../../../../backend/controllers/parfumsDuSudController.js';

export async function GET() {
  return await ParfumsDuSudAdminController.getChaptersTheme();
}

export async function POST(request) {
  return await ParfumsDuSudAdminController.updateChaptersTheme(request);
}
