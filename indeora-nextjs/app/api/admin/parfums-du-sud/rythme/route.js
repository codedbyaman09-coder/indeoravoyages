import { ParfumsDuSudAdminController } from '../../../../../backend/controllers/parfumsDuSudController.js';

export async function GET() {
  return await ParfumsDuSudAdminController.getRythme();
}

export async function POST(request) {
  return await ParfumsDuSudAdminController.updateRythme(request);
}
