import { GangeSpiritualiteAdminController } from '../../../../../backend/controllers/gangeSpiritualiteController.js';

export async function GET() {
  return await GangeSpiritualiteAdminController.getHero();
}

export async function POST(request) {
  return await GangeSpiritualiteAdminController.updateHero(request);
}
