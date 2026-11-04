import { ParfumsDuSudAdminController } from '../../../../../backend/controllers/parfumsDuSudController.js';

export async function GET() {
  return await ParfumsDuSudAdminController.getWhyIndeora();
}

export async function POST(request) {
  return await ParfumsDuSudAdminController.updateWhyIndeora(request);
}
