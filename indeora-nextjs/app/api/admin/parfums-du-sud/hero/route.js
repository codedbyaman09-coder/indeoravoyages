import { ParfumsDuSudAdminController } from '../../../../../backend/controllers/parfumsDuSudController.js';

export async function GET() {
  return await ParfumsDuSudAdminController.getHero();
}

export async function POST(request) {
  return await ParfumsDuSudAdminController.updateHero(request);
}
