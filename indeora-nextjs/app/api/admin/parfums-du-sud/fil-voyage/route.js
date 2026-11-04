import { ParfumsDuSudAdminController } from '../../../../../backend/controllers/parfumsDuSudController.js';

export async function GET() {
  return await ParfumsDuSudAdminController.getFilVoyage();
}

export async function POST(request) {
  return await ParfumsDuSudAdminController.updateFilVoyage(request);
}
