import { IndeDuSudAdminController } from '../../../../../backend/controllers/indeDuSudController.js';

export async function GET() {
  return await IndeDuSudAdminController.getHero();
}

export async function POST(request) {
  return await IndeDuSudAdminController.updateHero(request);
}
