import { ParfumsDuSudAdminController } from '../../../../../backend/controllers/parfumsDuSudController.js';

export async function GET() {
  return await ParfumsDuSudAdminController.getPostage();
}

export async function POST(request) {
  return await ParfumsDuSudAdminController.updatePostage(request);
}
