import { ParfumsDuSudAdminController } from '../../../../../backend/controllers/parfumsDuSudController.js';

export async function GET() {
  return await ParfumsDuSudAdminController.getHeroTheme();
}

export async function POST(request) {
  return await ParfumsDuSudAdminController.updateHeroTheme(request);
}
