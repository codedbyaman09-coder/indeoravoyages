import { DiwaliAdminController } from '../../../../../backend/controllers/diwaliController.js';

export async function GET() {
  return await DiwaliAdminController.getHero();
}

export async function POST(request) {
  return await DiwaliAdminController.updateHero(request);
}
