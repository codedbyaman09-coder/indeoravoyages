import { ParfumsDuSudAdminController } from '../../../../../backend/controllers/parfumsDuSudController.js';

export async function GET() {
  return await ParfumsDuSudAdminController.getRythmeTheme();
}

export async function POST(request) {
  return await ParfumsDuSudAdminController.updateRythmeTheme(request);
}
